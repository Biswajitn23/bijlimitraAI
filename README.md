<div align="center">

<img src="assets/readme/banner.svg" alt="BijliMitra AI — Your electricity bill, made simple" width="100%"/>

<br/>

[![Expo](https://img.shields.io/badge/Expo-58-000020?style=for-the-badge&logo=expo&logoColor=white)](https://expo.dev)
[![React Native](https://img.shields.io/badge/React_Native-0.88-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactnative.dev)
[![React](https://img.shields.io/badge/React-19-149ECA?style=for-the-badge&logo=react&logoColor=white)](https://react.dev)
[![Node](https://img.shields.io/badge/Node-22-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org)

[![Platform](https://img.shields.io/badge/Platform-Android%20%7C%20iOS%20%7C%20Web-1E40AF?style=flat-square&logo=android&logoColor=white)](#-getting-started)
[![Languages](https://img.shields.io/badge/Languages-English%20%7C%20%E0%A4%B9%E0%A4%BF%E0%A4%A8%E0%A5%8D%E0%A4%A6%E0%A5%80%20%7C%20%E0%AC%93%E0%AC%A1%E0%AC%BC%E0%AC%BF%E0%AC%86-D97706?style=flat-square)](#-multilingual-by-design)
[![Latest Release](https://img.shields.io/github/v/release/Biswajitn23/bijlimitraAI?style=flat-square&label=APK&color=059669)](https://github.com/Biswajitn23/bijlimitraAI/releases/latest)
[![Build](https://img.shields.io/github/actions/workflow/status/Biswajitn23/bijlimitraAI/release-apk.yml?style=flat-square&label=build)](https://github.com/Biswajitn23/bijlimitraAI/actions)
[![License](https://img.shields.io/github/license/Biswajitn23/bijlimitraAI?style=flat-square&color=2563EB)](LICENSE)
[![Stars](https://img.shields.io/github/stars/Biswajitn23/bijlimitraAI?style=flat-square&color=FBBF24)](https://github.com/Biswajitn23/bijlimitraAI/stargazers)

<a href="https://github.com/Biswajitn23/bijlimitraAI">
  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=20&pause=1200&color=38BDF8&center=true&vCenter=true&width=700&lines=Scan+your+electricity+bill+%E2%9A%A1;Understand+every+rupee+you+pay+%F0%9F%92%A1;Chat+with+Bijli+AI+in+English%2C+Hindi+or+Odia;Predict+next+month%27s+bill+before+it+arrives;Save+units.+Save+money.+Save+the+planet+%F0%9F%8C%B1" alt="Typing animation of BijliMitra AI taglines"/>
</a>

<br/>

**[✨ Features](#-features)** · **[🧠 How it works](#-how-it-works)** · **[🚀 Getting started](#-getting-started)** · **[📲 Get the APK](#-get-the-apk)** · **[🔌 API](#-optional-backend-api)** · **[🗺️ Roadmap](#-roadmap)**

</div>

<img src="assets/readme/divider.svg" width="100%" alt=""/>

## 💡 What is BijliMitra AI?

**BijliMitra** (*बिजली मित्र* · *ବିଜୁଳି ମିତ୍ର* — "friend of electricity") is a cross-platform mobile app that turns a confusing electricity bill into something a family can actually understand.

Snap a photo of your bill, and the app pulls out the numbers, explains the fixed charges, slabs and duties in plain language, warns you before you cross a pricier tariff slab, and suggests ways to use less. It's built around the **Odisha (OERC) tariff structure** and the four **Tata Power DISCOMs — TPCODL, TPWODL, TPSODL and TPNODL**.

> [!NOTE]
> **Project status:** BijliMitra AI is a polished, frontend-first prototype. Bill OCR and the Bijli AI assistant currently run on an on-device heuristic engine with realistic seeded data, so the whole experience works offline with no API keys. The service layer is structured so real OCR and LLM endpoints can be dropped in (see [Roadmap](#-roadmap)).

### 👥 Who is it for?

| | Persona | What they get |
|---|---|---|
| 🏠 | **Households** | Plain-language bill breakdown, due-date and prompt-rebate reminders |
| 👨‍👩‍👧 | **Families with several homes** | Manage multiple consumer IDs and meters in one place |
| ☀️ | **Solar adopters** | Bill calculator that accounts for solar export units |
| 🏪 | **Shops and small businesses** | Commercial (GPS) tariff category in the calculator |
| 🌾 | **Farmers** | Agricultural / irrigation tariff category |
| 🧑‍💻 | **Developers and students** | A clean, well-structured Expo + React Navigation codebase to learn from or fork |

<img src="assets/readme/divider.svg" width="100%" alt=""/>

## ✨ Features

<table>
<tr>
<td width="50%" valign="top">

### 📸 Smart Bill Scan
Capture with the camera or pick from the gallery. The OCR pipeline extracts consumer number, billing period, units, amount, due date and prompt-rebate date, with a confidence score and editable fields.

### 🤖 Bijli AI Assistant
Ask *"Why is my bill higher this month?"*, *"What is FPPCA?"* or *"How do I cut my bill?"* and get answers grounded in your bill and OERC tariff rules. Includes suggested-question chips, chat history, share and clear.

### 🧮 Tariff Calculator
Compute a full bill from units consumed across **Domestic (LT-1)**, **Commercial (GPS)** and **Agricultural** categories: slabs, fixed charges per kW, electricity duty, FPPA and rebate, with solar export units.

</td>
<td width="50%" valign="top">

### 📊 Energy Insights
Daily, weekly and monthly usage, six-month history, appliance-wise breakdown, projected month-end bill, and **anomaly detection** (weekend cooling surges, midnight standby leakage, slab-threshold risk).

### 🔔 Smart Notifications
Due-date alerts, prompt-payment rebate deadlines, high-usage and slab-limit warnings, monthly bill-generated reminders and grid outage alerts.

### 🏘️ Multiple Connections
Link several consumer IDs and meters (home, family home, shop) and switch between them.

</td>
</tr>
<tr>
<td valign="top">

### 🧾 Smart Bill Comparison
Compare any two bills side by side, spot unusual increases and run a **discrepancy audit** that flags billing errors.

### 🎯 Saving Goals and Eco Habits
Pick a target (10% / 20% / 30%), track the daily allowance, mark daily eco habits and build a streak with an **Eco Score**.

</td>
<td valign="top">

### 📴 Offline Mode
Previously viewed bills, extracted OCR records and analytics are cached, with a sync queue and an offline status banner.

### 🔐 Auth and Onboarding
Splash, onboarding carousel, landing, login, register and forgot-password flows, with a biometric-login option.

</td>
</tr>
</table>

<details>
<summary><b>🌗 Design details that make it feel good</b></summary>

<br/>

- 🌙 **Light and dark themes** with a hand-tuned palette (trust blue, electric cyan, warm amber)
- ⚡ **Animated energy graphics**: pulsing assistant button, animated electric meter, floating sparks and a live grid-wave (frequency and voltage)
- 🫧 **Springy bottom tab bar** with lift, scale and glow-capsule animations
- 🧯 Global **error boundary** and themed in-app alert dialogs
- 📱 Portrait-first layout, safe-area aware, tablet supported on iOS

</details>

<details>
<summary><b>🎨 Colour palette</b></summary>

<br/>

| Role | Light | Dark |
|---|---|---|
| Primary | ![#1E40AF](https://img.shields.io/badge/-%231E40AF-1E40AF?style=flat-square) | ![#3B82F6](https://img.shields.io/badge/-%233B82F6-3B82F6?style=flat-square) |
| Energy Amber | ![#D97706](https://img.shields.io/badge/-%23D97706-D97706?style=flat-square) | ![#F59E0B](https://img.shields.io/badge/-%23F59E0B-F59E0B?style=flat-square) |
| Electric Cyan | ![#0284C7](https://img.shields.io/badge/-%230284C7-0284C7?style=flat-square) | ![#38BDF8](https://img.shields.io/badge/-%2338BDF8-38BDF8?style=flat-square) |
| Success | ![#059669](https://img.shields.io/badge/-%23059669-059669?style=flat-square) | ![#10B981](https://img.shields.io/badge/-%2310B981-10B981?style=flat-square) |
| Danger | ![#DC2626](https://img.shields.io/badge/-%23DC2626-DC2626?style=flat-square) | ![#EF4444](https://img.shields.io/badge/-%23EF4444-EF4444?style=flat-square) |

</details>

### 🌐 Multilingual by design

The whole interface, onboarding, notifications and the AI assistant's answers are available in:

<div align="center">

| 🇬🇧 English | 🇮🇳 हिन्दी (Hindi) | 🇮🇳 ଓଡ଼ିଆ (Odia) |
|:---:|:---:|:---:|
| *Why is my bill higher?* | *मेरा बिल इस महीने अधिक क्यों है?* | *ମୋ ବିଲ୍ ଏ ମାସ କାହିଁକି ଅଧିକ?* |

</div>

<img src="assets/readme/divider.svg" width="100%" alt=""/>

## 🧠 How it works

```mermaid
flowchart LR
    A["📸 Scan bill<br/>camera or gallery"] --> B["🔎 OCR service<br/>extract fields"]
    B --> C["✏️ Verify and edit<br/>confidence score"]
    C --> D[("🗄️ Local database<br/>bills and history")]
    D --> E["📊 Insights<br/>trends and anomalies"]
    D --> F["🤖 Bijli AI<br/>explain in EN / HI / OD"]
    D --> G["🔔 Reminders<br/>due date and rebate"]
    E --> H["💰 Lower bill"]
    F --> H
    G --> H
    style A fill:#1E40AF,color:#fff,stroke:#38BDF8
    style H fill:#059669,color:#fff,stroke:#10B981
```

### 💸 Odisha domestic tariff (LT-1) used by the calculator

| Slab | Units | Rate |
|---|---|---|
| 1 | 0 – 50 | ₹3.00 / unit |
| 2 | 51 – 200 | ₹4.80 / unit |
| 3 | 201 – 400 | ₹5.80 / unit |
| 4 | Above 400 | ₹6.20 / unit |

Plus a fixed charge of ₹40 per kW, 5% electricity duty, ₹0.15 / unit FPPA, and a 2% prompt-payment rebate. Commercial and agricultural categories are also supported.

### 🏗️ Architecture

```mermaid
flowchart TB
    subgraph UI["📱 Presentation"]
        N["React Navigation<br/>Auth stack + Bottom tabs"]
        S["Screens<br/>Home · Bills · Bijli AI · Insights · Profile"]
        C["Components<br/>Modals · Energy graphics"]
    end
    subgraph CTX["🧩 Context providers"]
        T["Theme"] --- L["Language"] --- A["Auth"] --- AL["Themed Alerts"]
    end
    subgraph SVC["⚙️ Services"]
        BS["backendService"]
        OCR["ocrService"]
        AI["aiService"]
        CALC["calculatorService"]
        OFF["offlineService"]
        NOT["notificationService"]
        CON["connectionService"]
        DB[("database")]
    end
    UI --> CTX
    UI --> SVC
    BS --> OCR & AI & DB
    subgraph API["🖥️ Optional backend (zero-dependency Node)"]
        SRV["backend/server.js<br/>REST + JSON store"]
    end
    BS -. "future" .-> SRV
```

<details>
<summary><b>📁 Project structure</b></summary>

```text
bijlimitraAI/
├── App.js                    # Provider tree: Theme → Alerts → Language → Auth → Navigator
├── index.js                  # Expo entry point
├── app.json                  # Expo config (permissions, icons, bundle IDs)
├── eas.json                  # EAS build profiles: development / preview (APK) / production (AAB)
├── assets/                   # App icons and splash
├── backend/
│   ├── server.js             # Standalone REST API (no dependencies)
│   └── data/bijli_database.json
├── scripts/
│   ├── verify-all-features.js    # Feature verification suite
│   └── comprehensive-audit.js    # Code audit runner
├── .github/workflows/
│   └── release-apk.yml       # Build APK with EAS → publish GitHub Release
└── src/
    ├── navigation/           # Root, Auth stack, Main bottom tabs
    ├── screens/
    │   ├── auth/             # Splash, Onboarding, Landing, Login, Register, Forgot password
    │   ├── home/             # HomeScreen
    │   └── FeatureScreens.js # Bills, Insights, Assistant, Profile
    ├── components/           # FeatureModals, EnergyGraphics, ErrorBoundary
    ├── context/              # Theme, Language, Auth, ThemedAlert
    ├── services/             # backend, calculator, offline, notifications, connections
    │   ├── api/              # aiService, ocrService
    │   └── db/               # database
    └── theme/colors.js       # Light and dark palettes
```

</details>

### 🧰 Tech stack

<div align="center">

![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white)
![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![React Navigation](https://img.shields.io/badge/React_Navigation-6B52AE?style=for-the-badge&logo=react&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![EAS Build](https://img.shields.io/badge/EAS_Build-4630EB?style=for-the-badge&logo=expo&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?style=for-the-badge&logo=githubactions&logoColor=white)

</div>

<img src="assets/readme/divider.svg" width="100%" alt=""/>

<!--
## 📱 Screenshots

Add screenshots to `assets/screenshots/` and uncomment this block.

<div align="center">
  <img src="assets/screenshots/home.png" width="22%" alt="Home"/>
  <img src="assets/screenshots/bills.png" width="22%" alt="Bills"/>
  <img src="assets/screenshots/assistant.png" width="22%" alt="Bijli AI"/>
  <img src="assets/screenshots/insights.png" width="22%" alt="Insights"/>
</div>
-->

## 🚀 Getting started

### Prerequisites

- **Node.js 22+** and npm
- The **Expo Go** app on your phone, or an Android emulator / iOS simulator

### Run the app

```bash
# 1. Clone
git clone https://github.com/Biswajitn23/bijlimitraAI.git
cd bijlimitraAI

# 2. Install
npm install

# 3. Start the dev server, then scan the QR code with Expo Go
npm start
```

| Command | What it does |
|---|---|
| `npm start` | Start the Expo dev server |
| `npm run android` | Open on an Android device or emulator |
| `npm run ios` | Open on an iOS simulator (macOS) |
| `npm run web` | Run in the browser |

The app is self-contained and works out of the box with seeded demo accounts, with no environment variables or API keys required.

### Verify the code

```bash
node scripts/verify-all-features.js
```

## 📲 Get the APK

Every push to `main` triggers the **Build and Release Expo APK** workflow, which builds an Android APK with EAS and publishes it as a GitHub Release.

1. Open the **[latest release](https://github.com/Biswajitn23/bijlimitraAI/releases/latest)**
2. Download `app-latest.apk`
3. Open it on your Android phone and allow *Install from unknown sources* if prompted

<details>
<summary><b>🛠️ Build it yourself with EAS</b></summary>

<br/>

```bash
npm install -g eas-cli
eas login

eas build --platform android --profile preview      # installable .apk
eas build --platform android --profile production   # .aab for Play Store
```

The release workflow needs an `EXPO_TOKEN` secret in your repository settings.

</details>

## 🔌 Optional backend API

A tiny, **zero-dependency** Node.js REST server with a JSON file store lives in [`backend/`](backend/server.js).

```bash
node backend/server.js          # http://localhost:5000  (set PORT to change)
curl http://localhost:5000/api/health
```

<details>
<summary><b>Endpoints</b></summary>

<br/>

| Method | Route | Purpose |
|---|---|---|
| `GET` | `/api/health` | Service health check |
| `GET` | `/api/users` | List users |
| `GET` | `/api/users/:id` | Get a user |
| `POST` | `/api/users` | Create a user |
| `POST` | `/api/bills/upload` | Register an uploaded bill |
| `GET` | `/api/bills/uploads/:userId` | List a user's uploads |
| `POST` | `/api/bills/extract` | Run extraction on an upload |
| `GET` | `/api/bills/extracted/:userId` | List extracted bills |
| `PUT` | `/api/bills/extracted/:id` | Correct extracted fields |
| `GET` | `/api/consumption/:userId` | Monthly consumption history |
| `POST` | `/api/ai/ask` | Ask the assistant a question |

</details>

## 🧭 Roadmap

- [x] Bill scan flow with editable extracted fields
- [x] Trilingual UI (English, Hindi, Odia)
- [x] Tariff calculator for domestic, commercial and agricultural
- [x] Insights, anomaly detection and bill comparison
- [x] Offline cache and sync queue
- [x] Automated APK build and GitHub Release
- [ ] Connect a production OCR endpoint
- [ ] Connect a live LLM for the Bijli AI assistant
- [ ] Wire the app to the backend API and a persistent database
- [ ] Real payment and bill-fetch integrations
- [ ] Unit and end-to-end tests

Have an idea? [Open an issue](https://github.com/Biswajitn23/bijlimitraAI/issues).

## 🤝 Contributing

Contributions are welcome.

1. Fork the repo
2. Create a branch: `git checkout -b feature/amazing-idea`
3. Commit your changes: `git commit -m "feat: add amazing idea"`
4. Push and open a Pull Request

## 📄 License

Released under the [MIT License](LICENSE).

<img src="assets/readme/divider.svg" width="100%" alt=""/>

<div align="center">

**Built with ⚡ and ☕ for Odisha's electricity consumers**

If BijliMitra AI helps you, consider giving it a ⭐

[![Star this repo](https://img.shields.io/badge/⭐_Star_this_repo-FBBF24?style=for-the-badge&logoColor=black)](https://github.com/Biswajitn23/bijlimitraAI)

<sub>Made by <a href="https://github.com/Biswajitn23">@Biswajitn23</a></sub>

</div>
