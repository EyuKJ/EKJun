# EKJun Dashboard

A cross-platform (iOS, Android, Web) application designed for studying new technologies and tracking trading activities. Built using Expo (React Native) and Expo Router.

## Project Vision
This dashboard will serve as a centralized hub for tracking advancements in AI, React, and Mobile development, alongside financial tracking for Bursa, SGX, and US markets. It is designed to be highly extensible, allowing for future integrations with a local API, backend servers, and LLM (Large Language Model) agents like Gemini for daily deep search updates.

## Architecture

The app is structured using **Expo Router** for file-based navigation, organizing screens logically and providing scalable routing for all platforms.

### Navigation Hierarchy
- **Login Screen** (Entry point)
- **Dashboard (Main Tabs)**
  - **Tech** (Deep Dive Topics)
    - AI (Python, ML) -> *LLM*, *Agent*
    - React -> *Android & iOS*, *Web*
    - Mobile -> *Android (Java & Kotlin)*, *iOS (ObjC & Swift)*
  - **Finance** (Market Tracking)
    - Bursa
    - SGX
    - US
  - **MiniEyu** (AI Chatbot)
    - *Coming Soon* placeholder
  - **Menu** (Settings & Options)

## Future Roadmap & Enhancements
- **LLM Integration**: Establish services to connect with local LLMs (e.g., Gemini) to perform daily web searches and populate the Tech and Finance feeds.
- **Local API & Server**: Transition from mock data to a local server architecture to handle complex business logic and background agent tasks.

## Getting Started
To run the project locally on any platform:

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
