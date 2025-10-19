# 📱 Smart Auto Apology Messenger

A React Native Expo app that automatically sends contextual apology messages when you miss phone calls.

## ✨ Features

- ⏰ **Time-Based Rules** - Create rules that trigger based on time of day and day of week
- 👤 **Contact Overrides** - Set specific rules for individual contacts
- 📝 **Dynamic Templates** - Use placeholders like `{{contact_name}}` and `{{time}}`
- 💬 **WhatsApp Integration** - Send messages via WhatsApp (demo mode)
- 📊 **Event History** - Track all missed calls and sent messages
- ⚙️ **Easy Settings** - Configure auto-send and default messages

## 🚀 Quick Start

### Prerequisites
- Node.js (v20+)
- npm or yarn
- Expo Go app on your phone (optional)

### Installation

1. **Install dependencies**:
   ```powershell
   npm install
   ```

2. **Start the development server**:
   ```powershell
   npm start
   ```

3. **Run the app**:
   - Press `w` for web
   - Scan QR code with Expo Go for mobile
   - Press `a` for Android emulator
   - Press `i` for iOS simulator

## 📖 Usage

### Creating a Rule

1. Go to **Manage Rules** from home screen
2. Tap the **+** button
3. Set time range (e.g., 09:00 - 17:00)
4. Select days (optional - leave empty for all days)
5. Set priority (1-10, higher = more important)
6. Enter message template with placeholders
7. Save the rule

### Example Rule

**Weekday Work Hours**:
- Time: 09:00 - 17:00
- Days: Mon, Tue, Wed, Thu, Fri
- Priority: 8
- Message: "Sorry I missed your call {{contact_name}}! I'm at work until {{time}}. I'll call you back soon!"

### Testing

Use the **Simulate Missed Call** feature on the home screen to test your rules without actual phone calls.

## 🧪 Running Tests

```powershell
npm test
```

## 📁 Project Structure

```
smart_apologyApp/
├── App.js                      # Main app with navigation
├── package.json                # Dependencies
├── app.json                    # Expo configuration
├── screens/                    # App screens
│   ├── HomeScreen.js           # Dashboard
│   ├── SettingsScreen.js       # Settings
│   ├── RulesScreen.js          # Rules list
│   └── AddRuleScreen.js        # Add/edit rule
├── components/                 # Reusable components
│   ├── RuleItem.js             # Rule display
│   ├── TimeRangePicker.js      # Time selector
│   └── MessagePreviewModal.js  # Message preview
├── services/                   # Business logic
│   ├── ruleEngine.js           # Rule matching
│   ├── storageService.js       # Data persistence
│   ├── callDetector.js         # Call detection
│   └── whatsappService.js      # Messaging
├── hooks/                      # Custom React hooks
│   └── useRules.js             # Rule management
└── tests/                      # Test suite
    ├── ruleEngine.test.js      # Unit tests
    └── run-tests.js            # Test runner
```

## 🔧 Configuration

### Settings Screen

- **Auto-Send**: Enable/disable automatic message sending
- **Default Message**: Fallback message when no rules match

### Message Placeholders

- `{{contact_name}}` - Replaced with contact's name or phone number
- `{{time}}` - Replaced with current time

## 📝 Notes

- This is a **demo version** with simulated messaging
- Real call detection requires native modules (not included)
- WhatsApp integration opens WhatsApp app with pre-filled message
- All data is stored in memory (will reset on app restart)

## 🎯 Next Steps

To make this production-ready:
1. Implement real call detection using native modules
2. Add AsyncStorage for persistent data storage
3. Add user authentication
4. Implement actual WhatsApp API integration
5. Add more messaging platforms (SMS, Telegram, etc.)

## 📄 License

Private/Proprietary

## 👤 Version

v0.1.0 - Demo/Prototype
