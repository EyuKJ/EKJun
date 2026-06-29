# EKJun — Personal Dashboard

> A cross-platform mobile app (iOS, Android) built with **Expo Router** & **React Native**.  
> A centralized hub for tech learning, financial market news, and a personal profile resume.

---

## App Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      app/_layout.tsx                        │
│                     (Root Entry Point)                      │
└─────────────────────────┬───────────────────────────────────┘
                          │
┌─────────────────────────▼───────────────────────────────────┐
│               app/(tabs)/_layout.tsx                        │
│              Tab Navigator  ·  5 Tabs  ·  Ionicons          │
└──┬───────────┬──────────┬────────────┬───────────────────┬──┘
   │           │          │            │                   │
   ▼           ▼          ▼            ▼                   ▼
👤 Profile  ⚙️ Tech   💹 Finance  🤖 MiniEyu          ☰ Menu
```

---

## Navigation Flowchart

```
👤 PROFILE (1st tab — default)
└── profile/index.tsx
    ├── Hero Card (name, title, location, contact)
    ├── About
    ├── Experience  (DZH International · ITEA · First Online)
    ├── Education   (MMU — Bachelor AI + Diploma IT)
    ├── Technical Skills  (pills by category)
    ├── Certificates  (Google Cloud · AWS)
    └── 🔗 LinkedIn CTA → Linking.openURL

⚙️ TECH (Stack Navigator)
├── tech/index.tsx          → Section list
│
├── tech/ai/index.tsx       → AI (Python, ML)
│   ├── tech/ai/llm.tsx     → LLM
│   │   ├── 🌱 Beginner     ─┐
│   │   ├── ⚡ Intermediate  ├─► tech/level-detail.tsx
│   │   └── 🔥 Advanced     ─┘   (shared screen via params)
│   │
│   └── tech/ai/agent.tsx   → Agents
│       ├── 🌱 Beginner     ─┐
│       ├── ⚡ Intermediate  ├─► tech/level-detail.tsx
│       └── 🔥 Advanced     ─┘
│
└── tech/react/index.tsx    → React Ecosystem
    ├── tech/react/native.tsx → React Native
    │   ├── 🌱 Beginner     ─┐
    │   ├── ⚡ Intermediate  ├─► tech/level-detail.tsx
    │   └── 🔥 Advanced     ─┘
    │
    └── tech/react/web.tsx   → React Web
        ├── 🌱 Beginner     ─┐
        ├── ⚡ Intermediate  ├─► tech/level-detail.tsx
        └── 🔥 Advanced     ─┘

💹 FINANCE (Stack Navigator)
├── finance/index.tsx       → Market list
├── finance/bursa.tsx       → 🇲🇾 Bursa Malaysia  → 🔗 News → Linking.openURL
├── finance/sgx.tsx         → 🇸🇬 SGX Singapore   → 🔗 News → Linking.openURL
└── finance/us.tsx          → 🇺🇸 US Markets       → 🔗 News → Linking.openURL

🤖 MINIEYU
└── minieyu/index.tsx       → AI Chat (coming soon)

☰ MENU
└── menu/index.tsx          → Settings & options
```

---

## File Structure

```
EKJun/
├── app/
│   ├── _layout.tsx                    ← Root layout
│   ├── index.tsx                      ← Entry redirect
│   └── (tabs)/
│       ├── _layout.tsx                ← Tab bar (5 tabs)
│       ├── profile/
│       │   └── index.tsx              ← Resume/profile screen
│       ├── tech/
│       │   ├── _layout.tsx            ← Stack navigator
│       │   ├── index.tsx              ← Tech section list
│       │   ├── level-detail.tsx       ← Shared level content (params)
│       │   ├── ai/
│       │   │   ├── index.tsx          ← AI topic list
│       │   │   ├── llm.tsx            ← LLM level selector
│       │   │   └── agent.tsx          ← Agents level selector
│       │   ├── react/
│       │   │   ├── index.tsx          ← React topic list
│       │   │   ├── native.tsx         ← React Native level selector
│       │   │   └── web.tsx            ← React Web level selector
│       │   └── mobile/
│       │       ├── index.tsx
│       │       ├── android.tsx
│       │       └── ios.tsx
│       ├── finance/
│       │   ├── _layout.tsx            ← Stack navigator
│       │   ├── index.tsx              ← Market list
│       │   ├── bursa.tsx              ← Bursa news + links
│       │   ├── sgx.tsx                ← SGX news + links
│       │   └── us.tsx                 ← US market news + links
│       ├── minieyu/
│       │   └── index.tsx
│       └── menu/
│           └── index.tsx
├── components/
│   └── ScreenWrapper.tsx              ← Shared layout wrapper
├── app.json
└── package.json
```

---

## Key Design Patterns

| Pattern | Details |
|---|---|
| **File-based routing** | Expo Router — folder structure = URL routes |
| **Stack inside Tabs** | `tech/_layout.tsx` + `finance/_layout.tsx` each have a Stack navigator |
| **Shared screen via params** | `level-detail.tsx` receives `level`, `topic`, `data` via `useLocalSearchParams` |
| **External links** | `Linking.openURL` used in Finance news cards + Profile LinkedIn/GitHub |
| **Reusable component** | `ScreenWrapper` provides consistent safe-area padding on all screens |
| **Icons** | `@expo/vector-icons` Ionicons on all tab bar items |

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | [Expo](https://expo.dev) (SDK 56) |
| Navigation | [Expo Router](https://expo.github.io/router) v3 |
| Language | TypeScript |
| Styling | React Native StyleSheet |
| Icons | `@expo/vector-icons` (Ionicons) |

---

## Getting Started

```bash
# Install dependencies
npm install

# Start the Expo development server
npx expo start

# Run on specific platforms
npm run ios
npm run android
npm run web
```

---

## Roadmap

- [ ] **LLM Integration** — Connect to Gemini API for live tech & finance content
- [ ] **Real Finance Data** — Live stock prices via market APIs
- [ ] **MiniEyu AI Chat** — Full AI chatbot powered by LLM backend
- [ ] **Local API Server** — Backend for data aggregation and agent tasks
- [ ] **Push Notifications** — Daily tech & market digest alerts
