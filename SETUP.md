# راه‌اندازی R4Vn Music Web

سایت کاملاً استاتیک است و روی GitHub Pages رایگان اجرا می‌شود. برای ورود با گوگل و همگام‌سازی با اپ، از Firebase (پلن رایگان Spark) استفاده می‌شود.

## ۱) انتشار روی GitHub Pages
1. پروژه را در یک ریپازیتوری گیت‌هاب قرار بده (شاخه‌ی `main`).
2. در ریپازیتوری: Settings > Pages > Source را روی **GitHub Actions** بگذار.
3. با هر push روی `main`، فایل `.github/workflows/deploy.yml` سایت را می‌سازد و منتشر می‌کند.
   آدرس سایت: `https://USERNAME.github.io/REPO/`

## ۲) ساخت پروژه‌ی Firebase
1. در console.firebase.google.com یک پروژه بساز.
2. Build > Authentication > Sign-in method > **Google** را فعال کن.
3. Authentication > Settings > Authorized domains: دامنه‌ی `USERNAME.github.io` را اضافه کن.
4. Build > Firestore Database را بساز (Production mode) و محتوای فایل `firestore.rules` را در تب Rules بگذار.
5. Project settings > Your apps > Web app: مقادیر config را بردار.

## ۳) کلیدها در گیت‌هاب
در ریپازیتوری: Settings > Secrets and variables > Actions > New repository secret. این شش مورد را بساز:

```
NEXT_PUBLIC_FIREBASE_API_KEY
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN
NEXT_PUBLIC_FIREBASE_PROJECT_ID
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID
NEXT_PUBLIC_FIREBASE_APP_ID
```

(این کلیدها محرمانه نیستند؛ امنیت با rules فایربیس تامین می‌شود.)

## ۴) تنظیمات اپ و لینک APK
در `lib/config.ts` مقدار `APK_URL` را به لینک فایل APK در بخش Releases گیت‌هاب تغییر بده. `APP_PACKAGE` الان `com.example.musicplayer` است (همان applicationId فعلی اپ). قبل از انتشار در گوگل‌پلی اسم نهایی را انتخاب کن و هر دو جا را عوض کن، چون با عوض شدن آن، یک اپ جدید حساب می‌شود.

## ۵) اضافه کردن آهنگ
آهنگ‌ها در `data/catalog.ts` و آیتم‌های فروشگاه در `data/store.ts` هستند. بعد از هر تغییر در قیمت، سطح یا شناسه‌ی آیتم‌ها این دستور را اجرا کن تا قوانین Firestore هم به‌روز شوند: `node scripts/gen-rules.mjs` و بعد محتوای `firestore.rules` را دوباره در Firebase منتشر کن. تصاویر در `public/images`. فقط آهنگ‌هایی را اضافه کن که حق انتشار قانونی‌شان را داری (آهنگ خودت، لایسنس آزاد/Creative Commons یا با اجازه‌ی خواننده). آهنگ‌های فعلی فقط نمونه‌ی آزمایشی هستند.

---

## قرارداد داده بین سایت و اپ (Firestore)

اپ باید با **همان پروژه‌ی Firebase** و ورود Google (Firebase Auth) کار کند. سند کاربر فقط بعد از پذیرفتن قوانین ساخته می‌شود.

### `users/{uid}`
```
rp, totalEarned, listenSeconds, displayName, email, photoURL
createdAt, consentAt, lastEarnAt (timestamp سرور)
```
**کسب RP توسط اپ:** هر بار حداکثر ۵ RP، و فقط وقتی از نوشتن قبلی کافی وقت گذشته باشد (۵۵ ثانیه به‌ازای هر RP). در یک update باید همه‌ی این‌ها با هم عوض شوند:
`rp += d`، `totalEarned += d`، `listenSeconds += d*60`، `lastEarnAt = serverTimestamp()` با `1 <= d <= 5`.
**خرج کردن:** فقط داخل ترنزاکشنی که سند `owned` یا `inbox` را می‌سازد و دقیقاً به اندازه‌ی قیمت از `rp` کم می‌کند.

### `users/{uid}/inbox/{trackId}`: صف دانلود خودکار
```
trackId, title, artist, url, cost, status: "pending" | "delivered", sentAt
```
اپ با snapshot listener موارد `pending` را دانلود می‌کند و `status` را `delivered` می‌گذارد (فقط `status` و `sentAt` قابل تغییرند).

### `users/{uid}/owned/{itemId}`: خریدهای فروشگاه
```
itemId, name, kind: "themes" | "animations" | "visualizers", cost, status: "pending" | "applied"
```
اپ آن را اعمال می‌کند و `status` را `applied` می‌گذارد.

### `users/{uid}/sync/library`
```
favorites: string[], playlists: { id, name, trackIds: string[] }[], updatedAt
```

### `users/{uid}/sync/appearance`  (صفحه‌ی Customize)
```
style: "classic" | "dark" | "vetro" | "streaming"
icon: "classic" | "hiphop" | "rock" | "metal" | "pop" | "electronic" | "jazz" | "classical" | "lofi" | "rnb" | "persian"
perStyle: { <style>: { motion: 0..3, fade: 0..1, wave: 0..1, tint: 0..1, glass: 0..1, grain: bool, liquid: bool } }
updatedAt
```

### لینک مستقیم
سایت `r4vnmusic://add?id=..&title=..&artist=..&url=..` و `r4vnmusic://apply?style=..&icon=..` را باز می‌کند. اپ باید برای scheme `r4vnmusic` (hostهای `add` و `apply`) یک intent-filter داشته باشد.

## امنیت: چه چیزی تضمین شده و چه چیزی نه
قوانین فعلی این‌ها را **روی سرور** اجرا می‌کنند: هر کاربر فقط به داده‌ی خودش دسترسی دارد؛ خرید و دریافت آهنگ فقط با کم شدن دقیق قیمت از RP و رسیدن به سطح لازم ثبت می‌شود؛ RP فقط با نرخ حدود یک امتیاز در دقیقه بالا می‌رود.
هنوز تضمین **نمی‌کنند** که کاربر واقعاً آهنگ گوش داده است (کلاینت می‌تواند در سرعت واقعی زمان، تقلب کند). برای اعتبارسنجی کامل باید محاسبه‌ی RP را به Cloud Functions ببری (پلن Blaze).

## قبل از انتشار عمومی
- ایمیل پشتیبانی را در `app/privacy/page.tsx` و `app/terms/page.tsx` بگذار و متن‌ها را یک متخصص بخواند.
- آهنگ‌های دمو (SoundHelix) را با موسیقی خودت یا موسیقی با مجوز جایگزین کن.
- RP نباید پول یا رمزارز شود و قابل خرید و فروش نباشد (در متن‌ها هم نوشته شده است).
