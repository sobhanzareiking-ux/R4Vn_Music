'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import {
  GoogleAuthProvider,
  deleteUser,
  onAuthStateChanged,
  reauthenticateWithPopup,
  signInWithPopup,
  signOut as firebaseSignOut,
  type User,
} from 'firebase/auth'
import { collection, doc, onSnapshot } from 'firebase/firestore'
import { getDb, getFirebaseAuth, isFirebaseConfigured } from '@/lib/firebase'
import {
  createUserDoc,
  deleteAllUserData,
  touchUser,
  type InboxItem,
  type Library,
  type OwnedItem,
  type UserProfile,
} from '@/lib/sync'

interface AuthState {
  configured: boolean
  user: User | null
  loading: boolean
  profile: UserProfile | null
  library: Library
  inbox: InboxItem[]
  owned: OwnedItem[]
  needsConsent: boolean
  signIn: () => Promise<void>
  signOut: () => Promise<void>
  acceptConsent: () => Promise<void>
  declineConsent: () => Promise<void>
  deleteAccount: () => Promise<void>
}

const emptyLibrary: Library = { favorites: [], playlists: [] }

const AuthContext = createContext<AuthState | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(isFirebaseConfigured)
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [profileLoaded, setProfileLoaded] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [library, setLibrary] = useState<Library>(emptyLibrary)
  const [inbox, setInbox] = useState<InboxItem[]>([])
  const [owned, setOwned] = useState<OwnedItem[]>([])
  const touched = useRef(false)

  useEffect(() => {
    const auth = getFirebaseAuth()
    if (!auth) return
    return onAuthStateChanged(auth, (u) => {
      setUser(u)
      setLoading(false)
    })
  }, [])

  useEffect(() => {
    const db = getDb()
    touched.current = false
    setProfileLoaded(false)
    if (!db || !user) {
      setProfile(null)
      setLibrary(emptyLibrary)
      setInbox([])
      setOwned([])
      return
    }

    const unsubs = [
      onSnapshot(
        doc(db, 'users', user.uid),
        (snap) => {
          setProfile(snap.exists() ? (snap.data() as UserProfile) : null)
          setProfileLoaded(true)
          if (snap.exists() && !touched.current) {
            touched.current = true
            touchUser(db, user).catch(() => {})
          }
        },
        () => setProfileLoaded(true),
      ),
      onSnapshot(doc(db, 'users', user.uid, 'sync', 'library'), (snap) => {
        const d = snap.data()
        setLibrary({ favorites: d?.favorites ?? [], playlists: d?.playlists ?? [] })
      }),
      onSnapshot(collection(db, 'users', user.uid, 'inbox'), (snap) =>
        setInbox(snap.docs.map((d) => d.data() as InboxItem)),
      ),
      onSnapshot(collection(db, 'users', user.uid, 'owned'), (snap) =>
        setOwned(snap.docs.map((d) => d.data() as OwnedItem)),
      ),
    ]
    return () => unsubs.forEach((u) => u())
  }, [user])

  const signIn = useCallback(async () => {
    const auth = getFirebaseAuth()
    if (!auth) return
    await signInWithPopup(auth, new GoogleAuthProvider())
  }, [])

  const signOut = useCallback(async () => {
    const auth = getFirebaseAuth()
    if (auth) await firebaseSignOut(auth)
  }, [])

  const acceptConsent = useCallback(async () => {
    const db = getDb()
    if (db && user) await createUserDoc(db, user)
  }, [user])

  const declineConsent = useCallback(async () => {
    await signOut()
  }, [signOut])

  const deleteAccount = useCallback(async () => {
    const auth = getFirebaseAuth()
    const db = getDb()
    const current = auth?.currentUser
    if (!auth || !db || !current) return
    // Google asks the user to confirm again before anything is deleted
    await reauthenticateWithPopup(current, new GoogleAuthProvider())
    setDeleting(true)
    try {
      await deleteAllUserData(db, current.uid)
      await deleteUser(current)
    } finally {
      setDeleting(false)
    }
  }, [])

  const needsConsent = !!user && profileLoaded && profile === null && !deleting

  const value = useMemo<AuthState>(
    () => ({
      configured: isFirebaseConfigured,
      user,
      loading,
      profile,
      library,
      inbox,
      owned,
      needsConsent,
      signIn,
      signOut,
      acceptConsent,
      declineConsent,
      deleteAccount,
    }),
    [user, loading, profile, library, inbox, owned, needsConsent, signIn, signOut, acceptConsent, declineConsent, deleteAccount],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(): AuthState {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
