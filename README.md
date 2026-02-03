# SAGE (Simon AI Guidance Engine)

A mobile-first AI productivity coaching app that brings Simon from Better Creating's essentialist productivity system to users' pockets.

## Features

- **5 Productivity Coaches** - Daily Planning, Triage Inbox, Weekly Review, Deep Work, Habit Builder
- **Personalized Coaching** - Context-aware AI coaching with Simon's voice
- **Guided Workflows** - Step-by-step workflows based on proven frameworks (GTD, PARA, Essentialism, Deep Work, Atomic Habits)
- **Proactive Nudges** - Local notifications aligned with Simon's routines
- **Offline Support** - Core features work offline with cached sessions

## Tech Stack

- React Native (Expo)
- TypeScript
- React Native Paper (Material Design)
- Zustand (State Management)
- AsyncStorage (Persistence)
- React Navigation (Navigation)
- React Native Gifted Chat (Chat UI)
- OpenAI GPT-4 Turbo (AI Backend)

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```bash
cp .env.example .env
```

3. Add your OpenAI API key to `.env`:
```
EXPO_PUBLIC_OPENAI_API_KEY=sk-your-key-here
```

4. Start the app:
```bash
npm start
```

## Project Structure

```
src/
  components/     # Reusable UI components
  screens/        # Screen-level components
  store/          # Zustand stores
  services/       # API and external services
  utils/          # Helper functions
  types/          # TypeScript type definitions
  constants/      # App-wide constants
  config/         # Configuration files
```

## Development

- Run on iOS: `npm run ios`
- Run on Android: `npm run android`
- Run on Web: `npm run web`
- Type check: `npm run type-check`
- Lint: `npm run lint`

## License

Private - Hackathon Project
