# J-Tea Official Website

Official web companion, APK download hub, legal/help center, and Android App Links host for **J-Tea** (`com.example.j_tea`, Android 7.0+ / API 24+) — the campus social and academic Android app built exclusively for verified JIIT students (`@mail.jiit.ac.in`).

## Route Map

| Route | Purpose |
| --- | --- |
| `/` | Landing page showcasing all 5 core campus modules, privacy pillars, and 3-step install strip |
| `/download` | Direct Android APK download hub with GitHub Releases fallback, QR code, SHA-256 checksum copy, changelog, and expandable install guide |
| `/help` | Searchable FAQ accordion across all 5 app pillars plus `#contact` support & moderation reporting section |
| `/terms` | Terms of Service (clean on desktop & narrow Android WebViews) |
| `/privacy` | Privacy Policy covering `@mail.jiit.ac.in` verification, opt-in location, no location history hoarding, Ghost Mode & UGC moderation |
| `/u/[username]` | Public profile deep-link fallback card with dynamic OpenGraph metadata, **Open in App**, and **Download J-Tea APK** CTAs |
| `/.well-known/assetlinks.json` | Digital Asset Links manifest for Android App Links (`application/json`, no redirects) |
| `/robots.txt`, `/sitemap.xml` | Generated SEO metadata routes |

## Local Development & Verification

```bash
# Install dependencies
npm install

# Run local dev server
npm run dev

# Production checks (must all exit 0)
npx tsc --noEmit
npm run lint
npm run build
```

## Deploy to Vercel

1. Import this repository in [Vercel](https://vercel.com/new) (Framework Preset: **Next.js**).
2. Configure environment variables (see `.env.example`):

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical public origin without trailing slash (e.g. `https://j-tea.vercel.app`) for OpenGraph URLs, sitemap, and Android App Links |
| `NEXT_PUBLIC_APK_DOWNLOAD_URL` | Optional | Direct APK download URL override. When unset, `/download` fetches the latest `.apk` asset from `https://github.com/mohdsaim123/J-TEA/releases/latest` |
| `NEXT_PUBLIC_APK_VERSION` | Optional | Version tag override (e.g. `v1.0.0-beta`) used when `NEXT_PUBLIC_APK_DOWNLOAD_URL` is set |
| `NEXT_PUBLIC_APK_SHA256` | Optional | 64-char hex SHA-256 checksum override used when `NEXT_PUBLIC_APK_DOWNLOAD_URL` is set |

3. Deploy. `vercel.json` and `next.config.ts` automatically serve `/.well-known/assetlinks.json` with `Content-Type: application/json; charset=utf-8` and zero redirects.

## Group 2 Android Handoff Checklist

### 1. URLs to Wire Inside `com.example.j_tea` (`minSdk = 24`)
Replace `<domain>` with your deployed `NEXT_PUBLIC_SITE_URL` host:
- **Terms of Service (Profile / About WebView):** `https://<domain>/terms`
- **Privacy Policy (Profile / About WebView):** `https://<domain>/privacy`
- **Help & FAQ:** `https://<domain>/help`
- **Contact / Report Issue:** `https://<domain>/help#contact`
- **Download Hub (in-app update link / share):** `https://<domain>/download`
- **Shareable Profile Deep Link:** `https://<domain>/u/<username>`
- **App Links Verification Endpoint:** `https://<domain>/.well-known/assetlinks.json`

### 2. Publish the Signed Release APK
1. Build and sign the release `.apk` for `com.example.j_tea`.
2. Compute its SHA-256 checksum:
   ```bash
   sha256sum app-release.apk
   # or on PowerShell:
   Get-FileHash -Algorithm SHA256 .\app-release.apk
   ```
3. Create a new release on `https://github.com/mohdsaim123/J-TEA/releases` (e.g. tag `v1.0.0-beta`), attach the `.apk` asset, and paste the 64-character SHA-256 hex digest in the release notes. `/download` picks up the APK asset, file size, version tag, changelog, and checksum automatically.

### 3. Update `public/.well-known/assetlinks.json`
1. Extract the SHA-256 signing certificate fingerprint from your release keystore:
   ```bash
   keytool -list -v -keystore <path-to-release-keystore.jks> -alias <key-alias>
   ```
2. Replace `REPLACE_WITH_APP_SHA256_FINGERPRINT` in `public/.well-known/assetlinks.json` with the colon-separated uppercase SHA-256 fingerprint (keeping `package_name: "com.example.j_tea"`).
3. Redeploy to Vercel and verify on a connected Android device:
   ```bash
   adb shell pm verify-app-links --re-verify com.example.j_tea
   adb shell pm get-app-links com.example.j_tea
   ```
