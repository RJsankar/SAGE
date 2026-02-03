# SAGE Setup & Run Guide

## Prerequisites

Before running SAGE, make sure you have:

1. **Node.js** (v18 or higher)
   - Check: `node --version`
   - Download: https://nodejs.org/

2. **npm** or **yarn**
   - Check: `npm --version`
   - Comes with Node.js

3. **Expo CLI** (optional, but recommended)
   - Install: `npm install -g expo-cli`
   - Or use `npx expo` (no global install needed)

4. **Expo Go app** on your phone (for testing)
   - iOS: https://apps.apple.com/app/expo-go/id982107779
   - Android: https://play.google.com/store/apps/details?id=host.exp.exponent

5. **OpenAI API Key**
   - Get one at: https://platform.openai.com/api-keys

---

## Quick Start

### 1. Install Dependencies

```bash
cd "/Users/ramyasankar/Documents/RJ Hackathon/SAGE"
npm install
```

This will install all required packages including:
- React Native and Expo
- React Navigation
- React Native Paper
- Zustand
- OpenAI SDK
- And more...

### 2. Set Up Environment Variables

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Edit `.env` and add your OpenAI API key:

```env
EXPO_PUBLIC_OPENAI_API_KEY=sk-your-actual-api-key-here
EXPO_PUBLIC_OPENAI_MODEL=gpt-4-turbo-preview
EXPO_PUBLIC_OPENAI_MAX_TOKENS=1000
EXPO_PUBLIC_OPENAI_TEMPERATURE=0.7
APP_ENV=development
```

**Important:** Replace `sk-your-actual-api-key-here` with your actual OpenAI API key.

### 3. Start the Development Server

```bash
npm start
```

This will:
- Start the Expo development server
- Open Expo DevTools in your browser
- Show a QR code for testing on your phone

### 4. Run on Your Device

**Option A: Using Expo Go (Recommended for Testing)**

1. Open Expo Go app on your phone
2. Scan the QR code from the terminal/browser
3. The app will load on your device

**Option B: Using iOS Simulator (Mac only)**

```bash
npm run ios
```

**Option C: Using Android Emulator**

```bash
npm run android
```

**Option D: Using Web Browser**

```bash
npm run web
```

---

## Troubleshooting

### Issue: "Module not found" errors

**Solution:**
```bash
# Clear cache and reinstall
rm -rf node_modules
npm install
```

### Issue: Expo Go can't connect

**Solution:**
- Make sure your phone and computer are on the same WiFi network
- Try using the tunnel option: `npm start -- --tunnel`
- Check firewall settings

### Issue: OpenAI API errors

**Solution:**
- Verify your API key in `.env` file
- Make sure the key starts with `sk-`
- Check your OpenAI account has credits
- Verify the key has proper permissions

### Issue: TypeScript errors

**Solution:**
```bash
# Check for type errors
npm run type-check

# If errors persist, try:
rm -rf node_modules
npm install
```

### Issue: Metro bundler cache issues

**Solution:**
```bash
# Clear Metro cache
npx expo start --clear
```

---

## Development Commands

```bash
# Start development server
npm start

# Start with iOS simulator (Mac only)
npm run ios

# Start with Android emulator
npm run android

# Start web version
npm run web

# Type check (no compilation)
npm run type-check

# Lint code
npm run lint

# Clear cache and restart
npx expo start --clear
```

---

## Project Structure

```
SAGE/
├── src/
│   ├── components/     # UI components
│   ├── screens/        # Screen components
│   ├── store/          # Zustand stores
│   ├── services/        # API services
│   ├── utils/          # Utility functions
│   ├── types/          # TypeScript types
│   ├── constants/      # Constants & config
│   └── config/         # App configuration
├── .env                # Environment variables (create this)
├── app.json            # Expo configuration
├── package.json        # Dependencies
└── tsconfig.json       # TypeScript config
```

---

## First Run Checklist

- [ ] Node.js installed (`node --version`)
- [ ] Dependencies installed (`npm install`)
- [ ] `.env` file created with OpenAI API key
- [ ] Expo Go app installed on phone (for testing)
- [ ] Development server started (`npm start`)
- [ ] App loads on device/simulator

---

## Testing the App

### Basic Flow Test

1. **Onboarding:**
   - App should show onboarding screen on first launch
   - Fill in goals, projects, and deep work window
   - Tap "Save & Continue"

2. **Home Screen:**
   - Should see 5 coach cards
   - Tap a coach card

3. **Coach Details:**
   - Should see coach description
   - Tap "Start Coaching Session"

4. **Chat:**
   - Should see chat interface
   - Type a message
   - Should receive AI response (requires OpenAI API key)

5. **Workflow:**
   - Go back to coach details
   - Tap "Start Workflow"
   - Complete workflow steps
   - Should see completion screen

---

## Environment Variables Reference

| Variable | Description | Required |
|----------|-------------|----------|
| `EXPO_PUBLIC_OPENAI_API_KEY` | Your OpenAI API key | ✅ Yes |
| `EXPO_PUBLIC_OPENAI_MODEL` | Model to use (default: gpt-4-turbo-preview) | No |
| `EXPO_PUBLIC_OPENAI_MAX_TOKENS` | Max tokens per response (default: 1000) | No |
| `EXPO_PUBLIC_OPENAI_TEMPERATURE` | Response creativity (default: 0.7) | No |
| `APP_ENV` | Environment (development/production) | No |

**Note:** All `EXPO_PUBLIC_*` variables are exposed to the client. Never commit `.env` file to git.

---

## Common Issues & Solutions

### "Cannot find module '@react-native-community/datetimepicker'"

**Solution:**
```bash
npm install @react-native-community/datetimepicker
```

### "Network request failed" when calling OpenAI

**Solution:**
- Check your internet connection
- Verify API key is correct
- Check OpenAI API status: https://status.openai.com/
- Verify you have API credits

### App crashes on startup

**Solution:**
1. Check console for error messages
2. Verify all dependencies installed: `npm install`
3. Clear cache: `npx expo start --clear`
4. Check `.env` file exists and has valid API key

### Time picker doesn't work

**Solution:**
```bash
# Install the date picker package
npm install @react-native-community/datetimepicker

# For iOS, may need to run:
cd ios && pod install && cd ..
```

---

## Building for Production

### Web Build (for Demo)

```bash
npx expo export:web
```

This creates a `web-build/` folder that can be deployed.

### Mobile Builds (Post-Hackathon)

```bash
# iOS
eas build --platform ios

# Android
eas build --platform android
```

Requires Expo Application Services (EAS) account.

---

## Need Help?

1. Check the console for error messages
2. Review the `.specify/` folder for documentation
3. Check Expo docs: https://docs.expo.dev/
4. Check React Native Paper docs: https://callstack.github.io/react-native-paper/

---

## Quick Reference

```bash
# Setup (first time only)
npm install
cp .env.example .env
# Edit .env with your OpenAI API key

# Run app
npm start

# Then scan QR code with Expo Go app
```

---

**Ready to go!** 🚀
