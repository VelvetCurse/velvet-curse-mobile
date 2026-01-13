# ⚰️ Velvet Curse Mobile

> _"Where luck determines your fate in the shadows."_

![Velvet Curse Preview](.github/preview.gif)

## 🛠️ Arcane Stack

This project runs on the bleeding edge of React Native performance:

- **Core:** React Native 0.76 (New Architecture enabled)
- **Language:** TypeScript
- **Graphics Engine:** @shopify/react-native-skia (High-perf 2D Graphics)
- **Animation:** React Native Reanimated 3
- **Authentication:** Google Sign-In (SHA-1 secured)
- **State:** React Context + Optimized Prop Drilling

## 🔮 Key Features

- **Bridgeless Rendering:** Fully removed the JS Bridge for direct C++ communication.
- **Skia Canvas:** Custom slot machine reels rendered purely on the GPU using Skia.
- **Motion Blur:** Dynamic blur effects on reels calculated via Reanimated Shared Values.
- **Secure Auth:** Integrated Google OAuth with backend validation flow.

## ⚔️ Getting Started

### Prerequisites

- Node.js 18+
- Android JDK 17
- A physical device (Recommended for Skia performance)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/VelvetCurse/velvet-curse-mobile.git

# 2. Install dependencies
yarn install

# 3. Setup Environment
cp .env.example .env
# (Add your API_URL and GOOGLE_WEB_CLIENT_ID)

# 4. Summon the App
yarn android

```

## 📜 License

This project is part of the Velvet Curse universe.
Copyright © 2026 **gothd**.

---

_Developed with ☕ by [gothd](https://www.google.com/search?q=https://github.com/gothd)_
