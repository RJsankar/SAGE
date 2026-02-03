# How to Run SAGE

## 🚀 Quick Start (3 Steps)

### 1️⃣ Install Dependencies
```bash
cd "/Users/ramyasankar/Documents/RJ Hackathon/SAGE"
npm install
```

### 2️⃣ Set Up Environment Variables
```bash
# Copy the example file
cp .env.example .env

# Edit .env file and add your OpenAI API key:
# EXPO_PUBLIC_OPENAI_API_KEY=sk-your-actual-key-here
```

**Get OpenAI API Key:**
- Go to https://platform.openai.com/api-keys
- Create a new secret key
- Copy it to your `.env` file

### 3️⃣ Start the App
```bash
npm start
```

This will:
- ✅ Start the Expo development server
- ✅ Show a QR code in the terminal
- ✅ Open Expo DevTools in your browser

---

## 📱 Running on Your Device

### Option 1: Expo Go App (Easiest)

1. **Install Expo Go** on your phone:
   - iOS: https://apps.apple.com/app/expo-go/id982107779
   - Android: https://play.google.com/store/apps/details?id=host.exp.exponent

2. **Scan the QR code** shown in terminal/browser

3. **Wait for app to load** (first time may take a minute)

**Note:** Make sure your phone and computer are on the same WiFi network.

---

## 💻 Running on Simulator/Emulator

### iOS Simulator (Mac only)
```bash
npm run ios
```

### Android Emulator
```bash
npm run android
```

**Prerequisites:**
- iOS: Xcode installed
- Android: Android Studio with emulator set up

---

## 🌐 Running on Web Browser

```bash
npm run web
```

Opens the app in your default browser at `http://localhost:8081`

---

## 🔧 Troubleshooting

### "Module not found" errors
```bash
# Clear and reinstall dependencies
rm -rf node_modules
npm install
```

### Can't connect to Expo Go
```bash
# Try tunnel mode
npm start -- --tunnel

# Or make sure phone and computer are on same WiFi
```

### OpenAI API errors
- ✅ Check `.env` file exists and has `EXPO_PUBLIC_OPENAI_API_KEY`
- ✅ Verify API key starts with `sk-`
- ✅ Check OpenAI account has credits
- ✅ Verify internet connection

### Metro bundler issues
```bash
# Clear Metro cache
npx expo start --clear
```

### TypeScript errors
```bash
# Check for type errors
npm run type-check
```

---

## 📋 Development Commands

| Command | Description |
|---------|-------------|
| `npm start` | Start Expo dev server |
| `npm run ios` | Run on iOS simulator |
| `npm run android` | Run on Android emulator |
| `npm run web` | Run on web browser |
| `npm run type-check` | Check TypeScript types |
| `npm run lint` | Lint code |

---

## ✅ First Run Checklist

- [ ] Node.js installed (`node --version` should show v18+)
- [ ] Dependencies installed (`npm install` completed)
- [ ] `.env` file created with OpenAI API key
- [ ] Expo Go app installed on phone (for testing)
- [ ] Development server started (`npm start`)
- [ ] QR code scanned or simulator opened
- [ ] App loads successfully

---

## 🎯 Testing the App

### Basic Flow:
1. **Onboarding** → Enter goals, projects, deep work window
2. **Home Screen** → See 5 coach cards
3. **Coach Details** → View coach info
4. **Chat** → Start coaching session (requires OpenAI API key)
5. **Workflow** → Complete Daily Planning or Weekly Review

---

## 📖 More Help

- **Detailed Setup:** See [SETUP.md](./SETUP.md)
- **Quick Reference:** See [QUICK_START.md](./QUICK_START.md)
- **Expo Docs:** https://docs.expo.dev/
- **React Native Paper:** https://callstack.github.io/react-native-paper/

---

## 🚨 Important Notes

1. **API Key:** Never commit `.env` file to git (it's in `.gitignore`)
2. **First Launch:** App will show onboarding screen
3. **Offline Mode:** Core features work offline, but chat requires internet
4. **Testing:** Use Expo Go for quick testing, simulators for deeper testing

---

**Ready?** Run `npm start` and scan the QR code! 🎉
