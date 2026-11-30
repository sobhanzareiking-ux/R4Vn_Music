import {
  arrayRemove,
  arrayUnion,
  collection,
  deleteDoc,
  doc,
  getDocs,
  updateDoc,
  runTransaction,
  serverTimestamp,
  setDoc,
  type Firestore,
} from 'firebase/firestore'
import type { Track } from '@/data/catalog'
import type { StoreItem } from '@/data/store'
import { WELCOME_BONUS_RP } from '@/lib/config'
import { getLevel } from '@/lib/rp'

export interface Playlist {
  id: string
  name: string
  trackIds: string[]
}

export interface UserProfile {
  rp: number
  totalEarned: number
  listenSeconds: number
  displayName?: string
  email?: string
  photoURL?: string
}

export interface Library {
  favorites: string[]
  playlists: Playlist[]
}

export interface OwnedItem {
  itemId: string
  name: string
  kind: string
  status: 'pending' | 'applied'
}

export interface InboxItem {
  trackId: string
  title: string
  artist: string
  url: string
  cost: number
  status: 'pending' | 'delivered'
}

const userRef = (db: Firestore, uid: string) => doc(db, 'users', uid)
const libraryRef = (db: Firestore, uid: string) => doc(db, 'users', uid, 'sync', 'library')
const inboxRef = (db: Firestore, uid: string, trackId: string) =>
  doc(db, 'users', uid, 'inbox', trackId)

type AuthUser = { uid: string; displayName: string | null; email: string | null; photoURL: string | null }

const identityOf = (user: AuthUser) => ({
  displayName: user.displayName ?? '',
  email: user.email ?? '',
  photoURL: user.photoURL ?? '',
  lastSeenAt: serverTimestamp(),
})

// Called only after the user accepted the privacy policy and terms.
export async function createUserDoc(db: Firestore, user: AuthUser) {
  await setDoc(userRef(db, user.uid), {
    ...identityOf(user),
    rp: WELCOME_BONUS_RP,
    totalEarned: WELCOME_BONUS_RP,
    listenSeconds: 0,
    createdAt: serverTimestamp(),
    consentAt: serverTimestamp(),
    lastEarnAt: serverTimestamp(),
  })
}

export async function touchUser(db: Firestore, user: AuthUser) {
  await updateDoc(userRef(db, user.uid), identityOf(user))
}

export async function deleteAllUserData(db: Firestore, uid: string) {
  for (const sub of ['inbox', 'owned', 'sync']) {
    const snap = await getDocs(collection(db, 'users', uid, sub))
    await Promise.all(snap.docs.map((d) => deleteDoc(d.ref)))
  }
  await deleteDoc(userRef(db, uid))
}

export type SendResult =
  | { ok: true; charged: number; resent: boolean }
  | { ok: false; reason: 'level' | 'rp' | 'profile'; need?: number }

export async function sendTrackToApp(
  db: Firestore,
  uid: string,
  track: Track,
): Promise<SendResult> {
  return runTransaction(db, async (tx) => {
    const uRef = userRef(db, uid)
    const iRef = inboxRef(db, uid, track.id)
    const [uSnap, iSnap] = await Promise.all([tx.get(uRef), tx.get(iRef)])
    if (!uSnap.exists()) return { ok: false, reason: 'profile' } as const

    const profile = uSnap.data() as UserProfile
    const payload = {
      trackId: track.id,
      title: track.title,
      artist: track.artist,
      url: track.url,
      status: 'pending',
      sentAt: serverTimestamp(),
    }

    if (iSnap.exists()) {
      tx.set(iRef, { ...payload, cost: iSnap.data().cost ?? 0 })
      return { ok: true, charged: 0, resent: true } as const
    }

    if (getLevel(profile.totalEarned ?? 0).level < track.minLevel) {
      return { ok: false, reason: 'level' } as const
    }
    if ((profile.rp ?? 0) < track.rpCost) {
      return { ok: false, reason: 'rp', need: track.rpCost - (profile.rp ?? 0) } as const
    }

    if (track.rpCost > 0) tx.update(uRef, { rp: (profile.rp ?? 0) - track.rpCost })
    tx.set(iRef, { ...payload, cost: track.rpCost })
    return { ok: true, charged: track.rpCost, resent: false } as const
  })
}

export async function toggleFavorite(
  db: Firestore,
  uid: string,
  trackId: string,
  isFavorite: boolean,
) {
  await setDoc(
    libraryRef(db, uid),
    {
      favorites: isFavorite ? arrayRemove(trackId) : arrayUnion(trackId),
      updatedAt: serverTimestamp(),
    },
    { merge: true },
  )
}

async function mutatePlaylists(
  db: Firestore,
  uid: string,
  change: (playlists: Playlist[]) => Playlist[],
) {
  await runTransaction(db, async (tx) => {
    const ref = libraryRef(db, uid)
    const snap = await tx.get(ref)
    const current = (snap.exists() ? (snap.data().playlists as Playlist[]) : []) ?? []
    tx.set(ref, { playlists: change(current), updatedAt: serverTimestamp() }, { merge: true })
  })
}

export function createPlaylist(db: Firestore, uid: string, name: string, trackId?: string) {
  return mutatePlaylists(db, uid, (list) => [
    ...list,
    { id: crypto.randomUUID(), name, trackIds: trackId ? [trackId] : [] },
  ])
}

export function deletePlaylist(db: Firestore, uid: string, playlistId: string) {
  return mutatePlaylists(db, uid, (list) => list.filter((p) => p.id !== playlistId))
}

export function addToPlaylist(db: Firestore, uid: string, playlistId: string, trackId: string) {
  return mutatePlaylists(db, uid, (list) =>
    list.map((p) =>
      p.id === playlistId && !p.trackIds.includes(trackId)
        ? { ...p, trackIds: [...p.trackIds, trackId] }
        : p,
    ),
  )
}

export function removeFromPlaylist(
  db: Firestore,
  uid: string,
  playlistId: string,
  trackId: string,
) {
  return mutatePlaylists(db, uid, (list) =>
    list.map((p) =>
      p.id === playlistId ? { ...p, trackIds: p.trackIds.filter((t) => t !== trackId) } : p,
    ),
  )
}

export type PurchaseResult =
  | { ok: true; already: boolean }
  | { ok: false; reason: 'level' | 'rp' | 'profile'; need?: number }

export async function purchaseStoreItem(
  db: Firestore,
  uid: string,
  item: StoreItem,
): Promise<PurchaseResult> {
  return runTransaction(db, async (tx) => {
    const uRef = userRef(db, uid)
    const oRef = doc(db, 'users', uid, 'owned', item.id)
    const [uSnap, oSnap] = await Promise.all([tx.get(uRef), tx.get(oRef)])
    if (!uSnap.exists()) return { ok: false, reason: 'profile' } as const
    if (oSnap.exists()) return { ok: true, already: true } as const

    const profile = uSnap.data() as UserProfile
    if (getLevel(profile.totalEarned ?? 0).level < item.minLevel) {
      return { ok: false, reason: 'level' } as const
    }
    if ((profile.rp ?? 0) < item.rpCost) {
      return { ok: false, reason: 'rp', need: item.rpCost - (profile.rp ?? 0) } as const
    }
    tx.update(uRef, { rp: (profile.rp ?? 0) - item.rpCost })
    tx.set(oRef, {
      itemId: item.id,
      name: item.name,
      kind: item.kind,
      cost: item.rpCost,
      status: 'pending',
      purchasedAt: serverTimestamp(),
    })
    return { ok: true, already: false } as const
  })
}
