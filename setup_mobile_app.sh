#!/bin/bash

# Mobile App Setup Script for Navya Clothingo
# This script sets up Capacitor and prepares the project for Android APK generation

echo "🚀 Setting up Mobile App (Android APK) for Navya Clothingo..."
echo ""

# Check if we're in the right directory
if [ ! -d "frontend" ]; then
    echo "❌ Error: frontend directory not found. Please run this script from the project root."
    exit 1
fi

cd frontend

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Error: Node.js is not installed. Please install Node.js first."
    exit 1
fi

echo "✅ Node.js version: $(node --version)"
echo ""

# Check if yarn is installed
if ! command -v yarn &> /dev/null; then
    echo "⚠️  Yarn not found. Installing yarn..."
    npm install -g yarn
fi

echo "📦 Installing Capacitor dependencies..."
yarn add @capacitor/core @capacitor/cli @capacitor/android

echo ""
echo "🔧 Initializing Capacitor..."
npx cap init "Navya Clothingo" "com.navyaclothingo.app" --web-dir=build

echo ""
echo "📱 Adding Android platform..."
npx cap add android

echo ""
echo "🏗️  Building React app for production..."
yarn build

echo ""
echo "🔄 Syncing with Capacitor..."
npx cap sync android

echo ""
echo "✅ Setup complete!"
echo ""
echo "📋 Next steps:"
echo "1. Install Android Studio from https://developer.android.com/studio"
echo "2. Open Android Studio and install Android SDK"
echo "3. Run: cd frontend && npx cap open android"
echo "4. In Android Studio: Build → Build Bundle(s) / APK(s) → Build APK(s)"
echo ""
echo "📱 Your APK will be generated in: frontend/android/app/build/outputs/apk/debug/app-debug.apk"
echo ""
echo "💡 Quick commands:"
echo "   - Build and sync: yarn cap:build"
echo "   - Open in Android Studio: yarn cap:open"
echo "   - Sync only: yarn cap:sync"

