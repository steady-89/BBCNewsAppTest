# BBC News Reader

A React Native application for browsing articles from selected news domains, built with TypeScript, TanStack Query, FlashList, and a custom theme system.

---

## Getting Started

### Prerequisites

- Xcode (iOS)
- Android Studio (Android)
- A free [NewsAPI](https://newsapi.org) api key

### Installation

```bash
# 1. Clone the repository
git clone git@github.com:steady-89/BBCNewsAppTest.git
cd BBCNewsAppTest

# 2. Install dependencies
yarn install

# 3. Install iOS pods
cd ios && pod install && cd ..

# 4. Add your API key — create a .env file at the project root
echo "NEWS_API_KEY=your_key_here" > .env
```

### Running the App

```bash
# iOS
yarn ios

# Android
yarn android
```

### Running Tests

```bash
npm test

---
```
