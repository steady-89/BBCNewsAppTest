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
```

---

## Key Architectural Decisions

### TanStack Query for Server State

`useArticles` is a thin wrapper around `useInfiniteQuery`. All loading, error, pagination, and caching concerns are delegated — there's no manual `useState` for any of these. The `queryKey` includes `[domains, sortBy]` so each combination is cached independently. A `staleTime` of 5 minutes guards against the NewsAPI's daily free tier limit.

### Pure API Layer

`newsApi.ts` contains no React state or hooks — just an async function that fetches and throws typed `NewsApiError` instances. This keeps the data-fetching concerns cleanly separated from the caching layer and makes the API layer trivially unit-testable.

### Scroll-Driven Pagination using FlashList

`onEndReached` triggers `fetchNextPage`, loading 25 articles at a time. `getNextPageParam` returns `undefined` when the last page contains fewer articles than `PAGE_SIZE`, signalling that pagination is exhausted.

## Known Limitations & Next Steps

**Security**
The NewsAPI key is bundled in the app via `react-native-config`.

**Rate limiting**
The NewsAPI free tier allows 100 requests per day. The app attempts to handle exhaustion gracefully with rate limit errors fail silently with an inline footer message rather than replacing the existing article list with an error screen.

**Offline support**
Articles aren't persisted locally. A future enhancement would cache the last result set using `react-native-mmkv` so the app is usable without a connection.

**Article detail**
Tapping an article opens it in an in-app WebView. A richer detail screen with the full article content, sharing, and bookmarking would have been a nice next step, time permitting.

**Dark theme and mode toggle**
The theme system supports the trivial addition of light/dark theme override via `ThemeProvider` — I was thinking more about the accessibility implications of being able to offer the option for users who struggle with bright screens.

**Accessibility**
The current implementation covers roles, states, and labels for all interactive elements. Outstanding improvements include announcing loading state changes to screen readers and testing at various font scales.

---

## Assumptions & Trade-offs

### API & Data

- **`/everything` endpoint over `/top-headlines`** — the brief strongly hints at this via the domains param. This assumption gives broader results but means articles aren't strictly top headlines for each source.
- **No request quota indicator** — the free tier's daily limit is handled defensively with `staleTime: 5min` but there's no user-facing indicator of remaining requests.

### Pagination

- **25 articles per page** — Chosen as a balance between initial load time and the number of network requests during scrolling.
- **Rate limit errors fail silently** — when pagination fails, the existing article list is preserved and an inline message is shown rather than replacing the screen with an error state.
