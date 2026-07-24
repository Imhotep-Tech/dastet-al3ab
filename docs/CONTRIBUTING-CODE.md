# Code Contribution Guide (دليل المساهمة البرمجية)

[📌 Main Portal](../README.md) | [💻 Local Setup Guide](./local-development.md) | [🏗️ Architecture](./architecture.md) | [📱 Android TWA Build](./android-twa-build.md) | [🎮 Game Creator Guide](./CONTRIBUTING-GAMES.md)

---

Thank you for your interest in contributing to **Dastet Al3ab**! We welcome all contributions from developers, whether it's bug fixes, performance optimizations, UI enhancements, or creating new game engines.

---

## 🔒 SECURITY POLICY & SAFEGUARDS (هام جداً - الأمان)

> [!CAUTION]
> **NEVER COMMIT SENSITIVE CREDENTIALS OR KEYSTORE FILES TO GIT!**
> 
> Before submitting any Pull Request, ensure that the following sensitive files are **NEVER** staged, committed, or pushed to the repository:
> - Android keystore files: `*.keystore`, `*.jks`
> - APK signature ID files: `*.idsig`
> - Environment variable files: `.env`, `.env.local`, `.env.production`
> - Signing passwords or API secrets.
> 
> Double-check your git staging area using `git status` prior to committing.

---

## 🛠️ Local Setup (إعداد بيئة التطوير)

To start working on the project locally:

1. **Clone the repository**:
   ```bash
   git clone https://github.com/Imhotep-Tech/dastet-al3ab.git
   cd dastet-al3ab
   ```
2. **Install Dependencies**:
   ```bash
   npm install
   ```
3. **Run Development Server**:
   ```bash
   npm run dev
   ```
   The application will start on `http://localhost:3000`.

For detailed information on service worker offline testing, visit the [Local Development Guide](./local-development.md).

---

## 📂 Project Structure (هيكل المشروع)

The project is built using **Next.js (App Router)** and **Tailwind CSS**. The main workspace layout:

- `src/app/`: App router page routes:
  - `(home)/`: Main game selection interface hub.
  - `creator/`: Creator Dashboard for game submission via form/email.
  - `game/[id]/`: Game Dispatcher (`GameDispatcher`) rendering engines.
- `src/engines/`: Game engine implementations (`TurnBasedEngine`, `McqEngine`, `TabooEngine`, `HotPotatoEngine`, `ImposterEngine`).
- `src/components/`: Reusable UI components (`BaseEngineLayout`, `PortalNav`, `Timer`, `InstructionsModal`).
- `src/hooks/`: Custom hooks (`useGameEngine` for managing turn/score state).
- `src/utils/`: Utility functions (`gameUtils.ts`).
- `src/data/`: Static JSON files defining game metadata (`games/`) and game cards (`cards/`).

---

## 🚀 Adding a New Engine Template (إضافة محرك ألعاب جديد)

If you have an idea for a completely new gameplay style, you can program a new Engine by following these steps:

1. **Create the Engine Component**:
   Create a new file in `src/engines/` (e.g. `MyNewEngine.tsx`). Rely on `BaseEngineLayout` for UI framing and `useGameEngine` for state management.
2. **Register the Engine**:
   Open `src/engines/GameDispatcher.tsx`, import your new engine component, and add it to the switch-case based on `config.engineTemplate`.
3. **Update the Creator Dashboard**:
   If the new engine requires a custom card schema (e.g., image options or multi-choice items), update the form in `src/app/creator/page.tsx`.

---

## 💻 Coding Standards (معايير كتابة الكود)

- **TypeScript**: Use strict TypeScript typing. Avoid `any` types. Define clear interfaces for engine props and game configurations.
- **Styling**: Use **Tailwind CSS** exclusively for styling. Maintain high-contrast UI elements adhering to slate-950 color themes.
- **Reusable UI**: Encapsulate repetitive components inside `src/components/`.
- **Separation of Concerns**: Keep business/game state inside `useGameEngine.ts` hooks and helper functions in `src/utils/`.

---

## 📝 Commit Messages (قواعد رسائل الالتزام)

We adhere to [Conventional Commits](https://www.conventionalcommits.org/):

- `feat: add a new feature` (e.g., `feat: add imposter game engine`)
- `fix: fix a bug` (e.g., `fix: timer reset on player turn change`)
- `docs: update documentation` (e.g., `docs: update TWA build steps`)
- `style: visual tweaks` (no logic changes)
- `refactor: code cleanup` (improving design without adding features)

---

## 🔄 Pull Request Workflow (إرسال التعديلات)

1. Verify code compiles locally without errors (`npm run build` and `npm run lint`).
2. Fork the repository on GitHub.
3. Create a feature branch: `git checkout -b feature/my-awesome-feature`
4. Commit changes following conventional commit rules.
5. Push to your fork: `git push origin feature/my-awesome-feature`
6. Open a **Pull Request** targeting the `main` branch with a clear title and description of your changes.

---

## 📄 Related Documents

- [Main Landing Page](../README.md)
- [System Architecture & PWA-to-TWA Workflow](./architecture.md)
- [Local Web Development Guide](./local-development.md)
- [Android TWA Build Pipeline](./android-twa-build.md)
- [Games Contribution Guide](./CONTRIBUTING-GAMES.md)
