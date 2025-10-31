# 📱 AyurSpace APK Build Guide

## ✅ Recommended: EAS Build (Cloud Build)

This is the easiest and most reliable way to build your APK.

### Step 1: Build the APK

```bash
cd /d/Major/AyurSpace
eas build --platform android --profile apk
```

**What happens:**

1. Your code is uploaded to Expo's servers
2. Build runs on cloud infrastructure (handles all native deps)
3. You get a download link when done (~10-20 minutes)
4. APK is signed and ready to install

### Step 2: Download and Install

Once the build completes:

- Check your email for the download link
- Or visit: https://expo.dev/accounts/pratik0403/projects/ayurspace/builds
- Download the APK
- Transfer to your Android device
- Install and test!

---

## 🛠️ Alternative: Local Build (If you have Android Studio)

### Prerequisites:

- Android Studio installed
- Android SDK configured
- JDK 17+ installed

### Steps:

1. **Navigate to android folder:**

```bash
cd /d/Major/AyurSpace/android
```

2. **Build the APK:**

```bash
./gradlew assembleRelease
```

3. **Find your APK:**

```
android/app/build/outputs/apk/release/app-release.apk
```

---

## 🚨 Known Issues Fixed

✅ **Clipboard package**: Replaced deprecated `@react-native-community/clipboard` with `@react-native-clipboard/clipboard`

✅ **Splash image**: Fixed path from `splash.png` to `splash-icon.png`

✅ **EAS configuration**: Added APK build profile to `eas.json`

---

## 📦 Current Build Configuration

**App Details:**

- Package: `com.ayurspace.app`
- Version: 1.0.0
- Min SDK: 24 (Android 7.0+)
- Target SDK: 36 (Android 14)

**Features:**

- Camera permission for plant scanning
- Offline-first with SQLite
- Multilingual support (EN, HI, MR)
- Ayurvedic plant encyclopedia
- AI-powered chat
- Wellness tracking

---

## 🎯 Quick Start Command

```bash
# Just run this to start the cloud build:
eas build --platform android --profile apk
```

**That's it!** The APK will be built and you'll get a download link. 🚀

---

## 📧 Build Notifications

You'll receive emails at your Expo account email for:

- Build started
- Build completed (with download link)
- Build failed (with error details)

You can also check build status at:
https://expo.dev/accounts/pratik0403/projects/ayurspace/builds

---

## 💡 Tips

- **First build**: Takes ~15-20 minutes
- **Subsequent builds**: Takes ~10-15 minutes
- **APK size**: ~50-80 MB (depends on assets)
- **Validity**: APK is signed and ready for distribution
- **Testing**: Install on any Android device (no developer mode needed)

---

**Need help?** Check EAS Build docs: https://docs.expo.dev/build/introduction/
