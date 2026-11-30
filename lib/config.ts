export const APP_NAME = 'R4Vn Music'
export const APP_SCHEME = 'r4vnmusic'
// Must equal applicationId in the Android app's build.gradle.kts.
// Pick the final id BEFORE publishing to Google Play: changing it later makes a different app.
export const APP_PACKAGE = 'com.example.musicplayer'

// Upload the APK to GitHub Releases and put its link here
export const APK_URL =
  'https://github.com/YOUR_USERNAME/YOUR_REPO/releases/latest/download/r4vn-music.apk'

export const DISCORD_URL = 'https://discord.gg/your-invite'

// Must stay 50: firestore.rules only accepts a new profile with exactly 50 RP
export const WELCOME_BONUS_RP = 50
export const RP_PER_MINUTE = 1
export const RP_DAILY_CAP = 300

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? ''

// Plain <img> tags do not get the GitHub Pages base path automatically
export const asset = (path: string) => `${BASE_PATH}${path}`
