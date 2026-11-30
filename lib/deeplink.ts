import type { Track } from '@/data/catalog'
import { APK_URL, APP_PACKAGE, APP_SCHEME } from '@/lib/config'

function query(track: Track): string {
  return new URLSearchParams({
    id: track.id,
    title: track.title,
    artist: track.artist,
    url: track.url,
  }).toString()
}

export function openInApp(track: Track) {
  const isAndroid = /android/i.test(navigator.userAgent)
  const q = query(track)
  if (isAndroid) {
    const fallback = encodeURIComponent(APK_URL)
    window.location.href = `intent://add?${q}#Intent;scheme=${APP_SCHEME};package=${APP_PACKAGE};S.browser_fallback_url=${fallback};end`
  } else {
    window.location.href = `${APP_SCHEME}://add?${q}`
  }
}

export function openApply(style: string, icon: string) {
  const q = new URLSearchParams({ style, icon }).toString()
  if (/android/i.test(navigator.userAgent)) {
    const fallback = encodeURIComponent(APK_URL)
    window.location.href = `intent://apply?${q}#Intent;scheme=${APP_SCHEME};package=${APP_PACKAGE};S.browser_fallback_url=${fallback};end`
  } else {
    window.location.href = `${APP_SCHEME}://apply?${q}`
  }
}
