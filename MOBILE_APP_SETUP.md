# Mobile App Setup Guide - Creating APK for Navya Clothingo

This guide will help you convert your React web application into an Android APK file using Capacitor.

## Prerequisites

1. **Node.js** (v16 or higher) - Already installed
2. **Java JDK 11 or higher** - Required for Android development
3. **Android Studio** - For building the APK
4. **Android SDK** - Installed via Android Studio

## Step 1: Install Capacitor

Navigate to the frontend directory and install Capacitor:

```bash
cd frontend
npm install @capacitor/core @capacitor/cli
npm install @capacitor/android
```

Or using yarn:
```bash
cd frontend
yarn add @capacitor/core @capacitor/cli
yarn add @capacitor/android
```

## Step 2: Initialize Capacitor

```bash
cd frontend
npx cap init
```

When prompted:
- **App name**: Navya Clothingo
- **App ID**: com.navyaclothingo.app
- **Web dir**: build

## Step 3: Add Android Platform

```bash
npx cap add android
```

## Step 4: Build Your React App

First, build your React app for production:

```bash
cd frontend
yarn build
# or
npm run build
```

## Step 5: Sync with Capacitor

After building, sync the web assets with Capacitor:

```bash
npx cap sync android
```

## Step 6: Open in Android Studio

```bash
npx cap open android
```

This will open your project in Android Studio.

## Step 7: Build APK in Android Studio

1. In Android Studio, go to **Build** → **Build Bundle(s) / APK(s)** → **Build APK(s)**
2. Wait for the build to complete
3. Click **locate** when the build finishes
4. The APK will be in: `frontend/android/app/build/outputs/apk/debug/app-debug.apk`

## Step 8: Generate Signed APK (For Production)

For a production-ready APK:

1. In Android Studio: **Build** → **Generate Signed Bundle / APK**
2. Select **APK**
3. Create a new keystore or use existing
4. Fill in the keystore information
5. Select **release** build variant
6. Build the APK

## Alternative: Build APK via Command Line

If you prefer command line:

```bash
cd frontend/android
./gradlew assembleDebug
```

The APK will be at: `frontend/android/app/build/outputs/apk/debug/app-debug.apk`

For release APK:
```bash
./gradlew assembleRelease
```

## Configuration Files Created

The setup will create:
- `frontend/capacitor.config.json` - Capacitor configuration
- `frontend/android/` - Android project folder
- `frontend/public/manifest.json` - PWA manifest (already created)

## Important Notes

1. **API URL**: Make sure your API URL in `mockApi.js` is accessible from mobile devices
2. **CORS**: Ensure your backend allows requests from the mobile app
3. **Permissions**: You may need to configure permissions in `AndroidManifest.xml` for:
   - Internet access (already included by default)
   - Camera (if you add image capture features)
   - Storage (for file uploads)

## Updating the App

After making changes to your React app:

1. Rebuild: `yarn build` or `npm run build`
2. Sync: `npx cap sync android`
3. Rebuild APK in Android Studio

## Troubleshooting

- **Build errors**: Make sure Android SDK is properly installed
- **API not working**: Check network permissions and CORS settings
- **Images not loading**: Verify image paths are correct for mobile

## Next Steps

After creating the APK, you can:
- Test on Android devices
- Upload to Google Play Store (requires signed release APK)
- Distribute directly to users

