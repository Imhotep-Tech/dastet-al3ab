# Local Web & PWA Development Guide

This guide walks you through setting up, running, debugging, and testing **Dastet Al3ab** locally on your web development environment.

---

## 📋 Prerequisites

Before starting, ensure you have the following installed on your workstation:

- **Node.js**: `v18.17.0` or `v20.x+` (LTS recommended). Check with `node -v`.
- **Package Manager**: `npm` (comes with Node.js) or `pnpm` / `yarn`.
- **Git**: Installed and configured.
- **Web Browser**: Google Chrome or Brave (recommended for auditing PWA manifest & service workers).

---

## 🚀 Step-by-Step Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Imhotep-Tech/dastet-al3ab.git
cd dastet-al3ab
```

### 2. Install Dependencies

Install project packages using `npm`:

```bash
npm install
```

### 3. Launch Development Server

Run Next.js dev server with Webpack configuration:

```bash
npm run dev
```

The application will launch on **`http://localhost:3000`**.

---

## 🛠️ Development Scripts Overview

The following scripts are defined in `package.json`:

| Script | Command | Purpose |
| :--- | :--- | :--- |
| `npm run dev` | `next dev --webpack` | Starts local development server with hot-module reloading (HMR) |
| `npm run build` | `next build --webpack && npx prettier --write public/sw.js` | Compiles Next.js production build and formats compiled Serwist service worker |
| `npm run start` | `next start` | Starts Node.js production server using compiled `.next` build |
| `npm run lint` | `eslint` | Runs ESLint checks across TypeScript and React codebases |

---

## 📱 Testing PWA & Service Worker Features Locally

Dastet Al3ab uses `@serwist/next` to generate an offline service worker (`public/sw.js`).

> [!NOTE]
> Service Workers are disabled by default in Next.js development mode (`npm run dev`) to prevent aggressive caching during UI development.

### To Test Offline Service Worker locally:

1. **Build the Production Application**:
   ```bash
   npm run build
   ```
2. **Start the Production Server**:
   ```bash
   npm run start
   ```
3. **Inspect in Chrome DevTools**:
   - Open `http://localhost:3000` in Google Chrome.
   - Press `F12` or `Cmd + Option + I` to open DevTools.
   - Go to the **Application** tab.
   - Under **Application -> Service Workers**, verify that `sw.js` is active and running.
   - Check **Application -> Manifest** to inspect manifest details (`name`, `short_name`, `icons`, `theme_color`).
4. **Test Offline Mode**:
   - In the **Application -> Service Workers** tab, check the **Offline** checkbox.
   - Reload the page. The app will continue rendering and playing all games fully offline!

---

## 🎮 Local Game Engine & Card Development

When adding or tweaking games locally:

1. Game metadata JSON files are placed in `src/data/games/`.
2. Card/question JSON files are placed in `src/data/cards/`.
3. Game layout templates live in `src/engines/` and are dispatched via `src/engines/GameDispatcher.tsx`.
4. State transitions can be tested directly on `http://localhost:3000/game/[id]` (e.g., `http://localhost:3000/game/egyptian-trivia`).

---

## 📄 Related Documents

- [Main Landing Page](../README.md)
- [System Architecture & PWA-to-TWA Workflow](./architecture.md)
- [Android TWA Build Pipeline](./android-twa-build.md)
- [Code Contribution Standards](./CONTRIBUTING-CODE.md)
- [Games Contribution Guide](./CONTRIBUTING-GAMES.md)
