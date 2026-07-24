# System Architecture & PWA-to-TWA Workflow

This document details the architectural design, dynamic update model, and security verification protocol powering **Dastet Al3ab** (دستة ألعاب).

---

## 🏗️ High-Level System Architecture

Dastet Al3ab is architected as a **Git-backed, offline-first Progressive Web App (PWA)** wrapped inside an **Android Trusted Web Activity (TWA)** container via Google's **Bubblewrap CLI**.

```mermaid
flowchart TD
    subgraph Git_Repository ["GitHub Repository (Imhotep-Tech/dastet-al3ab)"]
        Code["Next.js App Router Code"]
        Games["src/data/games/*.json"]
        Cards["src/data/cards/*.json"]
    end

    subgraph Hosting ["Vercel Edge Platform"]
        Deploy["Production Web App\n(https://dastet-al3ab.vercel.app)"]
        AssetLinks["/.well-known/assetlinks.json"]
    end

    subgraph Client_Side ["Player Devices"]
        subgraph PWA ["Web & Desktop PWA"]
            SW["Serwist Service Worker\n(Offline Caching)"]
            DOM["Client App (React 19)"]
        end

        subgraph Mobile_App ["Android App (TWA)"]
            TWAContainer["Custom Tabs / TWA Shell\n(com.imhoteptech.dastetal3ab)"]
            DigitalLinks["Digital Asset Links Verification"]
        end
    end

    Git_Repository -->|Push to main| Hosting
    Hosting --> SW
    Hosting --> AssetLinks
    TWAContainer -->|Render Web Content| Deploy
    DigitalLinks -->|Verify SHA-256| AssetLinks
```

---

## ⚡ Dynamic Updates (Over-The-Air without App Store Re-submissions)

One of the primary benefits of the Trusted Web Activity (TWA) architecture is **Over-The-Air (OTA) Instant Updates**:

1. **Web-Native Rendering**: The Android app does not embed a static copy of web HTML/JS inside the APK/AAB bundle. Instead, it renders the hosted web application directly from `https://dastet-al3ab.vercel.app/` using an optimized, standalone Chrome browser context.
2. **Instant Deployment**: Whenever a developer or game creator merges a PR to the `main` branch:
   - Vercel automatically builds and deploys the Next.js static production bundle.
   - All Android app users immediately receive the updated features, UI tweaks, or newly added game cards upon their next app launch.
3. **Zero Play Console Wait Times**: You do **not** need to re-compile the Android project or wait for Google Play Console app reviews to publish game content updates or bug fixes.
4. **Service Worker Fallback**: Serwist Service Worker (`@serwist/next`) caches application routes and JSON data files locally. When users open the app in remote areas (beaches, desert camps, road trips) without internet connectivity, the app loads instantly from cache.

---

## 🔒 Digital Asset Links (`assetlinks.json`) & URL Bar Removal

For Android to trust a TWA and render the web app in **full-screen standalone mode** (without showing Chrome's top address bar or browser controls), domain ownership must be proven via **Digital Asset Links**.

```mermaid
sequenceDiagram
    participant App as Android TWA Shell
    participant OS as Android System / Chrome
    participant Vercel as Vercel Host (dastet-al3ab.vercel.app)

    App->>OS: Launch TWA (Package: com.imhoteptech.dastetal3ab)
    OS->>Vercel: GET /.well-known/assetlinks.json
    Vercel-->>OS: Return JSON array with SHA-256 fingerprints
    OS->>OS: Compare Play Store App Signing Fingerprint with assetlinks.json
    alt Fingerprint Match Success
        OS-->>App: Trust verified! Hide URL address bar (Fullscreen mode)
    else Fingerprint Mismatch / File Missing
        OS-->>App: Verification failed. Show Chrome Custom Tab address bar header
    end
```

### Verification Criteria

The file must be served over HTTPS at the standard path:
`https://dastet-al3ab.vercel.app/.well-known/assetlinks.json`

File content structure:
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

> [!IMPORTANT]
> If Google Play App Signing is enabled in the Google Play Console, Google re-signs your published app with a production certificate. You **must** include both your local developer keystore SHA-256 fingerprint AND the Google Play App Signing fingerprint in `assetlinks.json`.

---

## 🆔 Package Identity & Metadata

The TWA container configuration is maintained in `twa-manifest.json` at the root of the repository:

| Property | Value | Description |
| :--- | :--- | :--- |
| **Package ID** | `com.imhoteptech.dastetal3ab` | Unique Android package identifier in Google Play |
| **Host Domain** | `dastet-al3ab.vercel.app` | Target web domain loaded by the TWA shell |
| **App Name** | `Dastet Al3ab` | Application display name |
| **Launcher Name** | `Dastet Al3ab` | Application title under app launcher |
| **Display Mode** | `standalone` | Launches without browser chrome/controls |
| **Theme Color** | `#020617` | Slate-950 status bar & navigation bar background |
| **Background Color** | `#020617` | Native splash screen background color |
| **Start URL** | `/` | Initial relative path launched in TWA |
| **Generator App** | `bubblewrap-cli` | Build framework used for wrapper generation |
| **Min SDK Version**| `21` | Compatible with Android 5.0 (API 21) and above |

---

## 📄 Related Documents

- [Main Landing Page](../README.md)
- [Local Web Development Guide](./local-development.md)
- [Android TWA Build Pipeline](./android-twa-build.md)
- [Code Contribution Standards](./CONTRIBUTING-CODE.md)
- [Games Contribution Guide](./CONTRIBUTING-GAMES.md)
