# Android TWA Mobile Build Pipeline (Bubblewrap CLI)

This document provides a comprehensive guide for building, signing, and releasing the **Dastet Al3ab** Android application (`.aab` bundle & `.apk`) using **Bubblewrap CLI**, Java Development Kit (JDK), and Android SDK.

---

## 🛠️ Prerequisites

Before building the Android package, verify that your environment contains the necessary tools:

1. **Java Development Kit (JDK 17)**:
   - JDK 17 is required by Android Gradle plugin. Verify with `java -version`.
   - Set your `JAVA_HOME` environment variable (e.g. `export JAVA_HOME=$(/usr/libexec/java_home -v 17)` on macOS).
2. **Android SDK Command-line Tools (`cmdline-tools`)**:
   - Includes `sdkmanager`, `build-tools`, and Android platforms (API 34/35).
   - Set `ANDROID_HOME` or `ANDROID_SDK_ROOT` in your shell configuration.
3. **Bubblewrap CLI (`@bubblewrap/cli`)**:
   - Install globally via npm:
     ```bash
     npm install -g @bubblewrap/cli
     ```
   - Verify installation: `bubblewrap --version`.

---

## ⚙️ Understanding `twa-manifest.json`

The root file `twa-manifest.json` controls how Bubblewrap generates the native Android Studio project wrapper:

```json
{
  "packageId": "com.imhoteptech.dastetal3ab",
  "host": "dastet-al3ab.vercel.app",
  "name": "Dastet Al3ab",
  "launcherName": "Dastet Al3ab",
  "display": "standalone",
  "themeColor": "#020617",
  "navigationColor": "#000000",
  "backgroundColor": "#020617",
  "enableNotifications": true,
  "startUrl": "/",
  "iconUrl": "https://dastet-al3ab.vercel.app/dasta.png",
  "maskableIconUrl": "https://dastet-al3ab.vercel.app/dasta-with-bg.png",
  "splashScreenFadeOutDuration": 300,
  "signingKey": {
    "path": "./android.keystore",
    "alias": "android"
  },
  "appVersionName": "1.0.0",
  "appVersionCode": 1,
  "generatorApp": "bubblewrap-cli",
  "webManifestUrl": "https://dastet-al3ab.vercel.app/manifest.json",
  "fallbackType": "customtabs",
  "minSdkVersion": 21
}
```

---

## 🔐 Keystore Signing Key Management

> [!CAUTION]
> **CRITICAL SECURITY REQUIREMENT**:
> Private keystore files (`.keystore`, `.jks`), signatures (`.idsig`), and key passwords MUST NEVER be committed to Git repositories or shared publicly.

### Generating a New Release Keystore (Initial Setup Only)

If you need to generate a new signing key:

```bash
keytool -genkey -v \
  -keystore android.keystore \
  -alias android \
  -keyalg RSA \
  -keysize 2048 \
  -validity 10000
```

Keep your keystore file stored securely (e.g. 1Password, Encrypted Secret Vault, or GitHub Actions Secrets).

---

## 🚀 Building Android Bundles (`.aab` & `.apk`)

### 1. Initialize / Update Android Project

If initializing from scratch or updating configurations:

```bash
bubblewrap init --manifest https://dastet-al3ab.vercel.app/manifest.json
```

Or update project setup using existing manifest:

```bash
bubblewrap merge
```

### 2. Build Release Artifacts

To compile the Android App Bundle (`.aab`) for Google Play Store upload and a signed release `.apk` for direct testing:

```bash
bubblewrap build
```

During execution, Bubblewrap will:
1. Validate JDK & Android SDK path configurations.
2. Download required Android build-tools.
3. Prompt for your keystore password and alias key password.
4. Output compiled release artifacts to the project root directory:
   - **`app-release-bundle.aab`**: Production bundle for Google Play Console upload.
   - **`app-release-signed.apk`**: Signed APK for direct testing on physical Android devices.

---

## 🌐 Digital Asset Links Setup & Verification

To hide the browser address bar header in the Android app, Google Play SHA-256 cert fingerprints must be published to `public/.well-known/assetlinks.json`.

```mermaid
flowchart LR
    A["Keystore / Play Console"] -->|1. Extract Fingerprint| B["SHA-256 Certificate Hash"]
    B -->|2. Insert into| C["public/.well-known/assetlinks.json"]
    C -->|3. Deploy to| D["https://dastet-al3ab.vercel.app"]
    D -->|4. Verified by| E["Android TWA Runtime"]
```

### 1. Extract Local Keystore SHA-256 Fingerprint

Run keytool to view your certificate SHA-256 hash:

```bash
keytool -list -v -keystore android.keystore -alias android
```

Output sample:
```text
Certificate fingerprints:
     SHA256: FA:C6:17:45:DC:09:03:78:6F:B9:ED:E6:2A:96:2B:39:9F:73:48:F0:BB:6F:89:9B:83:32:66:75:91:03:3B:9C
```

### 2. Extract Google Play App Signing SHA-256 Fingerprint

When publishing to Google Play:
1. Log in to [Google Play Console](https://play.google.com/console).
2. Select **Dastet Al3ab** -> **App Integrity** -> **App Signing**.
3. Copy the **SHA-256 certificate fingerprint** under "App signing key certificate".

### 3. Deploy Asset Links JSON

Create or update `public/.well-known/assetlinks.json` in your Next.js workspace:

```json
[
  {
    "relation": ["delegate_permission/common.handle_all_urls"],
    "target": {
      "namespace": "android_app",
      "package_name": "com.imhoteptech.dastetal3ab",
      "sha256_cert_fingerprints": [
        "FA:C6:17:45:DC:09:03:78:6F:B9:ED:E6:2A:96:2B:39:9F:73:48:F0:BB:6F:89:9B:83:32:66:75:91:03:3B:9C"
      ]
    }
  }
]
```

Deploy the changes to Vercel and verify via curl:

```bash
curl -i https://dastet-al3ab.vercel.app/.well-known/assetlinks.json
```

---

## 📄 Related Documents

- [Main Landing Page](../README.md)
- [System Architecture & PWA-to-TWA Workflow](./architecture.md)
- [Local Web Development Guide](./local-development.md)
- [Code Contribution Standards](./CONTRIBUTING-CODE.md)
- [Games Contribution Guide](./CONTRIBUTING-GAMES.md)
