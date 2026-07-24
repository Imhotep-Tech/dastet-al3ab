# Games Contribution Guide (دليل إضافة الألعاب)

[📌 Main Portal](../README.md) | [💻 Local Setup Guide](./local-development.md) | [🏗️ Architecture](./architecture.md) | [📱 Android TWA Build](./android-twa-build.md) | [💻 Code Contribution Guide](./CONTRIBUTING-CODE.md)

---

You can contribute and add new mini-games or party decks to the **Dastet Al3ab** platform either via a **GitHub Pull Request** (recommended) or by submitting a formatted **Email** through our built-in Creator Dashboard.

---

## Method 1: Add a Game Manually via GitHub (Recommended!) 🛠️

Adding a game via JSON files on GitHub gives you 100% control, is processed immediately upon PR merge, and earns you an official Contributor Badge!

### Step 1: Create the Game Configuration File

Inside the `src/data/games/` directory, create a JSON file named after your game (e.g., `my-cool-game.json`):

```json
{
  "id": "my-cool-game",
  "title": "My Awesome Game (لعبتي الرهيبة)",
  "author": "Your Name",
  "mode": "individual",
  "engineTemplate": "classic",
  "turnStrategy": "open",
  "themeColor": "#FF5733",
  "logo": "🔥",
  "hasTimer": true,
  "defaultTimerSeconds": 30,
  "isTimerCustomizable": true,
  "allowElimination": false,
  "instructions": "How to play goes here...",
  "cardsFile": "my-cool-game-cards.json"
}
```

### Configuration Properties Reference:

- **`id`**: A unique identifier string in English without spaces (use hyphens, e.g. `egyptian-trivia`).
- **`title`**: The display title of the game shown to players (supports Arabic & English).
- **`author`**: Creator/Developer name.
- **`mode`**: Game mode:
  - `individual`: Individual mode (every player for themselves).
  - `multi-team`: Multi-team mode (playing in teams).
- **`engineTemplate`**: Engine archetype:
  - `classic`: Turn-based text cards.
  - `mcq`: Question & Answer (requires cards with `question`, `options`, and `answer`).
  - `hot-potato`: Pass the phone before time expires.
  - `taboo`: Forbidden words (requires cards with `word` and `forbidden`).
  - `imposter`: Imposter / Spyfall mode.
- **`turnStrategy`**: Answering rules:
  - `sequential`: Player-by-player turns.
  - `open`: Free-for-all open response.
- **`themeColor`**: HEX accent color (e.g. `#FF5733`).
- **`logo`**: Visual emoji symbol (e.g. 🔥, 💣).
- **`hasTimer`**: Boolean (`true` / `false`) indicating if turn timer is enabled.
- **`defaultTimerSeconds`**: Default timer length in seconds.
- **`isTimerCustomizable`**: Can players adjust the timer before starting?
- **`allowElimination`**: Enables player elimination system upon incorrect answers.
- **`instructions`**: Gameplay rules shown in the instruction modal.
- **`cardsFile`**: Filename of the associated cards dataset in `src/data/cards/`.

---

### Step 2: Create the Cards File

Inside `src/data/cards/`, create a JSON file matching your `cardsFile` property (e.g., `my-cool-game-cards.json`).

**For Classic, Hot Potato, or Imposter Engines (Array of strings):**
```json
[
  "Challenge 1",
  "Challenge 2",
  "School"
]
```

**For MCQ Engines (Question & Options):**
```json
[
  {
    "question": "ما هي عاصمة مصر؟",
    "options": ["القاهرة", "الإسكندرية", "أسوان", "الأقصر"],
    "answer": "القاهرة"
  }
]
```

**For Taboo Engines (Word & Forbidden Terms):**
```json
[
  {
    "word": "تفاحة",
    "forbidden": "أحمر, فاكهة, شجرة"
  }
]
```

---

### Step 3: Test and Submit Pull Request

1. Test your new game locally by following the [Local Development Guide](./local-development.md).
2. Commit both JSON files (`src/data/games/` and `src/data/cards/`).
3. Submit a Pull Request targeting `main`.

---

## Method 2: Submitting via Creator Dashboard (Email) 📧

If you prefer not using Git:
1. Open Dastet Al3ab in your browser or Android app.
2. Navigate to **Add Game** (`/creator`).
3. Select **Email Submission**.
4. Fill in game rules and cards using the interactive builder form.
5. Click **Submit** to launch your email client with pre-formatted JSON data sent directly to our maintainers!

---

## 📄 Related Documents

- [Main Landing Page](../README.md)
- [System Architecture & PWA-to-TWA Workflow](./architecture.md)
- [Local Web Development Guide](./local-development.md)
- [Android TWA Build Pipeline](./android-twa-build.md)
- [Code Contribution Guide](./CONTRIBUTING-CODE.md)
