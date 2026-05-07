# 🇵🇰 QueueEye — Real-Time Queue Tracker

> Never waste hours waiting at NADRA, Passport Office, or Excise again.

![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)
![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white)

---

## 📱 The Problem

Citizens take token #200 at NADRA and wait 4+ hours — or go home and miss their turn.
There is no way to track queue progress remotely. QueueEye fixes this with just one phone.

---

## 💡 How It Works

1 person at office → points phone at token screen → OCR reads "Now Serving 44"
↓
Firebase Realtime DB
↓
Everyone else sees live number + ETA: "Your turn in 38 mins. Leave home now!"

---

## 🚀 Features

| Feature | Description |
|---|---|
| 📡 Live Token Streaming | Real-time token updates via Firebase |
| ⏱ Smart ETA | "Leave home now!" / "Head to counter!" / "Your turn NOW!" |
| 👥 Crowd Estimation | ML Kit estimates queue length from camera |
| 🔔 Ping Alerts | Get notified when your token is close |
| 💰 Streamer Rewards | Earn Rs 50 / 2hrs via Easypaisa |
| 💳 Premium Features | Rs 20 to skip ads or get priority ping |
| 📊 Visit History | Track previous office visits locally |

---

## 🏢 Supported Offices

- NADRA Lahore
- NADRA Karachi
- Passport Office Lahore
- Excise Office Lahore

---

## 🛠 Tech Stack

| Technology | Purpose |
|---|---|
| React Native + Expo | Mobile app framework |
| Firebase Realtime Database | Live token streaming |
| AsyncStorage | Local data persistence |
| React Navigation | Screen routing |
| ML Kit OCR | Token number reading |
| ML Kit Face Detection | Crowd size estimation |
| Expo Notifications | Push alerts |

---

## 📂 Project Structure

QueueEye/
├── src/
│   ├── screens/
│   │   ├── HomeScreen.js        ← Office selection
│   │   ├── StreamerScreen.js    ← Live streaming + OCR
│   │   ├── WatcherScreen.js     ← Live queue monitor
│   │   └── PaymentScreen.js     ← Premium features
│   ├── services/
│   │   ├── firebase.js          ← Firebase Realtime DB
│   │   ├── database.js          ← Local AsyncStorage
│   │   ├── ocr.js               ← ML Kit OCR
│   │   └── eta.js               ← ETA calculation logic
│   ├── components/
│   │   ├── TokenDisplay.js
│   │   └── ETACard.js
│   └── navigation/
│       └── AppNavigator.js
├── App.js
└── app.json

---

## ⚙️ Installation

```bash
# Clone the repo
git clone https://github.com/alimurtaza9dev-ctrl/QueueEye.git
cd QueueEye

# Install dependencies
npm install

# Run on web
npx expo start --web

# Run on Android
npx expo start --android
```

---

## 🔥 Firebase Setup

1. Create project at [console.firebase.google.com](https://console.firebase.google.com)
2. Enable **Realtime Database** in Test mode
3. Copy your config into `src/services/firebase.js`

Database structure:
```json
{
  "offices": {
    "nadra_lahore": {
      "currentToken": 44,
      "crowdSize": 70,
      "streamerActive": true,
      "updatedAt": 1715000000000
    }
  }
}
```

---

## 🗄 Database Design

### Firebase Realtime Database — Live Data
| Field | Type | Purpose |
|---|---|---|
| currentToken | Integer | Token number now being served |
| crowdSize | Integer | Estimated people in queue |
| streamerActive | Boolean | Is someone streaming live |
| updatedAt | Timestamp | Last update time |

### AsyncStorage — Local Data
| Key | Purpose |
|---|---|
| token_{officeId} | User's saved token number |
| history | Recent visit history |
| setting_paid_plan | Premium subscription status |

---

## 🤖 Unique Feature — ML Crowd Estimation

```javascript
import { FaceDetector } from '@react-native-ml-kit/face-detection';

export async function estimateCrowd(imageUri) {
  const faces = await FaceDetector.detect(imageUri, { performanceMode: 'fast' });
  // Multiply by 3 — many people face away or are partially hidden
  return faces.length * 3;
}
```

Watchers see warnings like:
- 🔴 Very long queue (80+ people). Come tomorrow.
- 🟡 Long queue. Expect a wait.
- ✅ Short queue! Great time to go.

---

## 📸 Screenshots

| Home Screen | Streaming Screen |
|---|---|
| Office selection + token input | Live camera + earnings counter |

| Watch Queue | Payment Screen |
|---|---|
| Live token + ETA | Premium plans via Easypaisa |

---

## 👤 Developer

**Ali Murtaza**
Government College University Faisalabad
Mobile Application Development — Assignment #2 (2026)

---

## 📄 License

This project is for educational purposes only.
