# Building APK for Navya Clothingo - Step by Step Guide

## ✅ What's Already Done

1. ✅ Capacitor installed and configured
2. ✅ Android platform added
3. ✅ React app built
4. ✅ Project synced with Capacitor

## 📱 Next Steps to Build APK

### Step 1: Install Android Studio

1. Download Android Studio from: https://developer.android.com/studio
2. Install it on your Mac
3. Open Android Studio and complete the setup wizard
4. It will automatically install the Android SDK

### Step 2: Find Your Android SDK Location

After installing Android Studio, the SDK is usually located at:
```
~/Library/Android/sdk
```

Or check in Android Studio:
- **Preferences** → **Appearance & Behavior** → **System Settings** → **Android SDK**
- Look for "Android SDK Location"

### Step 3: Configure SDK Location

Create a file `frontend/android/local.properties` with your SDK path:

```bash
cd frontend/android
echo "sdk.dir=/Users/YOUR_USERNAME/Library/Android/sdk" > local.properties
```

Replace `YOUR_USERNAME` with your actual Mac username.

**Or** if you know your username, run:
```bash
cd frontend/android
echo "sdk.dir=$HOME/Library/Android/sdk" > local.properties
```

### Step 4: Build the APK

#### Option A: Using Android Studio (Recommended)

1. Open Android Studio
2. File → Open → Navigate to `frontend/android` folder
3. Wait for Gradle sync to complete
4. Go to **Build** → **Build Bundle(s) / APK(s)** → **Build APK(s)**
5. Wait for build to complete
6. Click **locate** when done
7. Your APK will be at: `frontend/android/app/build/outputs/apk/debug/app-debug.apk`

#### Option B: Using Command Line

After setting up `local.properties`:

```bash
cd frontend/android
./gradlew assembleDebug
```

The APK will be at: `frontend/android/app/build/outputs/apk/debug/app-debug.apk`

### Step 5: Install APK on Your Phone

1. Transfer the APK file to your Android phone
2. Enable "Install from Unknown Sources" in your phone settings
3. Open the APK file and install

## 🔄 Updating the App

After making changes to your React app:

```bash
cd frontend
yarn build
npx cap sync android
```

Then rebuild the APK using Android Studio or Gradle.

## 📝 Quick Reference

**Project Location:**
- Android project: `frontend/android/`
- APK output: `frontend/android/app/build/outputs/apk/debug/app-debug.apk`

**Useful Commands:**
```bash
# Build React app
cd frontend && yarn build

# Sync with Capacitor
npx cap sync android

# Open in Android Studio
npx cap open android

# Build APK via command line (after SDK setup)
cd frontend/android && ./gradlew assembleDebug
```

## ⚠️ Troubleshooting

**"SDK location not found" error:**
- Make sure Android Studio is installed
- Create `local.properties` file with correct SDK path
- Verify SDK path exists: `ls ~/Library/Android/sdk`

**Build fails:**
- Make sure you have Java JDK 11+ installed
- Check Android SDK is properly installed via Android Studio
- Try cleaning the build: `./gradlew clean` then `./gradlew assembleDebug`

**APK too large:**
- This is normal for the first build
- Production builds can be optimized later

