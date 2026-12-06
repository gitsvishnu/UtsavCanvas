# UtsavCanvas

Production-ready hybrid Android application built with **Ionic React + TypeScript + Vite**, **Capacitor 6+**, **Konva.js (`react-konva`)**, **`@imgly/background-removal`**, and **`@capacitor-community/admob`**.

## Features Implemented
- **Multi-Language Engine:** Independent App UI language (`en`, `hi`, `mr`, `gu`, `ta`, `te`) and Banner Content language (`en`, `hi`, `mr`, `gu`, `ta`, `te`, `kn`, `bn`) with Google Fonts (`Rozha One`, `Khand`, `Noto Sans Devanagari`, `Noto Serif Tamil`, `Baloo Bhai 2`, `Playfair Display`) awaited via `document.fonts.ready`.
- **Quick Sender Profile (`@capacitor/preferences`):** Auto-fills sender footer & city across all templates.
- **6 Occasion Categories & 50+ Curated Wishes:** `BIRTHDAY`, `WEDDING`, `ANNIVERSARY`, `MILESTONE`, `FESTIVAL`, and `TRIBUTE` with a one-tap **Shuffle Wish** cycle.
- **Konva.js Layer Editor:** Pinch-zoom & drag gestures, Konva Transformer handles, text auto-fit, live aspect ratio switching (`9:16` 1080×1920, `1:1` 1080×1080, `4:5` 1080×1350), and `pixelRatio: 3` crisp PNG export.
- **Smart Photo Cutout:** Original, 100% local WASM AI background removal (`@imgly/background-removal`), and Bottom-Feathered Fade alpha mask (`createBottomFeatheredImage`).
- **Policy-Compliant AdMob Service (`src/services/admobService.ts`):** UMP consent flow, Home-only adaptive banner, Editor-preloaded export interstitial with 180-second cooldown, and Rewarded Video listener for VIP templates and watermark removal.
- **Native Share (`@capacitor/filesystem` + `@capacitor/share`):** Writes high-res PNG to `Directory.Cache` and opens the Android share sheet for WhatsApp Status, WhatsApp Chat, and Instagram Stories.

## Android Setup
1. Install dependencies and build:
   ```bash
   npm install
   npm run build
   npx cap add android
   npx cap sync android
   ```
2. Add your AdMob Application ID in `android/app/src/main/AndroidManifest.xml` inside `<application>`:
   ```xml
   <meta-data
       android:name="com.google.android.gms.ads.APPLICATION_ID"
       android:value="ca-app-pub-3940256099942544~3347511713" />
   ```
   *(Replace the Google sample App ID and test unit IDs in `src/services/admobService.ts` with your production IDs before release.)*
