#!/bin/bash

# Android SDK Setup Script
# This script helps configure the Android SDK path after installing Android Studio

echo "🔧 Android SDK Setup for Navya Clothingo Mobile App"
echo ""

# Check if Android Studio SDK exists
SDK_PATHS=(
    "$HOME/Library/Android/sdk"
    "$HOME/Android/Sdk"
    "/Applications/Android Studio.app/Contents"
)

SDK_FOUND=false
SDK_PATH=""

for path in "${SDK_PATHS[@]}"; do
    if [ -d "$path" ]; then
        SDK_PATH="$path"
        SDK_FOUND=true
        echo "✅ Found Android SDK at: $SDK_PATH"
        break
    fi
done

if [ "$SDK_FOUND" = false ]; then
    echo "❌ Android SDK not found!"
    echo ""
    echo "📥 Please install Android Studio first:"
    echo "   1. Download from: https://developer.android.com/studio"
    echo "   2. Install and complete the setup wizard"
    echo "   3. The SDK will be installed automatically"
    echo ""
    echo "After installation, run this script again or manually create:"
    echo "   frontend/android/local.properties"
    echo "   with content: sdk.dir=$HOME/Library/Android/sdk"
    exit 1
fi

# Create local.properties file
cd "$(dirname "$0")/frontend/android" || exit 1

echo "sdk.dir=$SDK_PATH" > local.properties
echo ""
echo "✅ Created local.properties with SDK path: $SDK_PATH"
echo ""
echo "🚀 You can now build the APK:"
echo "   cd frontend/android"
echo "   ./gradlew assembleDebug"
echo ""
echo "Or open in Android Studio:"
echo "   cd frontend"
echo "   npx cap open android"

