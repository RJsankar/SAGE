# Quick Start Guide - SAGE

## 🚀 Run in 3 Steps

### Step 1: Install Dependencies
```bash
cd "/Users/ramyasankar/Documents/RJ Hackathon/SAGE"
npm install
```

### Step 2: Set Up API Key
```bash
# Copy the example file
cp .env.example .env

# Edit .env and add your OpenAI API key
# Replace sk-your-api-key-here with your actual key
```

### Step 3: Start the App
```bash
npm start
```

Then:
- **📱 On Phone:** Open Expo Go app → Scan QR code
- **💻 On Simulator:** Press `i` (iOS) or `a` (Android)
- **🌐 On Web:** Press `w` (web browser)

---

## 📋 Prerequisites Checklist

- [ ] Node.js installed (v18+)
- [ ] OpenAI API key ready
- [ ] Expo Go app installed on phone (optional, for testing)

---

## 🔑 Getting OpenAI API Key

1. Go to https://platform.openai.com/api-keys
2. Sign in or create account
3. Click "Create new secret key"
4. Copy the key (starts with `sk-`)
5. Add it to `.env` file

---

## ⚡ Quick Commands

```bash
# Start development server
npm start

# Run on iOS simulator (Mac only)
npm run ios

# Run on Android emulator
npm run android

# Run on web browser
npm run web

# Type check
npm run type-check
```

---

## 🐛 Common Issues

**"Module not found"**
```bash
rm -rf node_modules && npm install
```

**"Cannot connect to Expo"**
- Make sure phone and computer are on same WiFi
- Try: `npm start -- --tunnel`

**"OpenAI API error"**
- Check `.env` file has correct API key
- Verify key starts with `sk-`
- Check OpenAI account has credits

---

## 📖 Full Documentation

See [SETUP.md](./SETUP.md) for detailed setup instructions.

---

**That's it!** 🎉 The app should now be running.
