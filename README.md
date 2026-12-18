# Smart Auto Apology Messenger

A React Native (Expo) prototype that prepares an apology message when you miss a phone call. Time-based rules decide which message template is used, and the message is personalized with the caller's name and the current time.

## Features

- **Time-based rules**: each rule has a start and end time (`HH:MM`), optional days of the week, a priority (1-10) and a message template. Ranges that cross midnight (for example `23:00-02:00`) are supported.
- **Rule management**: create, edit, enable/disable and delete rules, with input validation for time formats and empty templates.
- **Rule engine**: picks the enabled rule that matches the current day and time with the highest priority, and falls back to a default message when no rule matches. Per-contact override rules (keyed by phone number) are supported by the engine and checked first.
- **Message templates** with placeholders:
  - `{{contact_name}}`: the caller's name, or the phone number if no name is known
  - `{{time}}`: the current time
- **Missed call simulation**: enter a phone number and name on the home screen to preview the message that would be sent, then "send" it.
- **Event history**: the home screen lists recent missed-call and manual-send events (the last 50 are kept).
- **Settings**: toggle automatic sending and edit the default fallback message.
- **WhatsApp service**: builds a `whatsapp://send` link with the pre-filled message and falls back to `wa.me` when the app is not installed.

## Prototype Limitations

- Call detection is a stub: missed calls are simulated from the home screen.
- Sending is simulated in the current screens (the message is logged to the console); the WhatsApp link helper is available in `services/whatsappService.js`.
- Data is kept in memory and is reset when the app restarts. AsyncStorage is listed as a dependency but not used yet.
- There is no screen yet for editing per-contact overrides.

## Tech Stack

- React Native with Expo
- React Navigation (native stack)
- JavaScript
- Node's `assert` module for the rule engine tests

## Project Structure

```
App.js                       # Navigation stack (Home, Settings, Rules, AddRule)
screens/
├── HomeScreen.js            # Dashboard, call simulation, event history
├── RulesScreen.js           # List, toggle and delete rules
├── AddRuleScreen.js         # Create or edit a rule
└── SettingsScreen.js        # Auto-send and default message
components/
├── RuleItem.js
├── TimeRangePicker.js
└── MessagePreviewModal.js
services/
├── ruleEngine.js            # Rule matching and template rendering
├── storageService.js        # In-memory storage
├── callDetector.js          # Event emitter for (simulated) missed calls
└── whatsappService.js       # WhatsApp link and simulated send
hooks/
└── useRules.js              # Rule state management
tests/
├── ruleEngine.test.js
└── run-tests.js
```

## Getting Started

### Prerequisites

- Node.js and npm
- Expo Go on a phone, or an Android emulator / iOS simulator (optional)

### Install and run

```bash
npm install
npm start
```

Then press `w` for the web version, `a` for Android, `i` for iOS, or scan the QR code with Expo Go. You can also use `npm run android`, `npm run ios` or `npm run web`.

Note: `app.json` references icon and splash images in an `assets/` folder that is not included in the repository; add your own images or remove those entries if Expo reports missing files.

### Run the tests

```bash
npm test
```

## Usage

1. Open **Manage Rules** from the home screen and tap **+** to add a rule.
2. Set the time range, select days (leave empty for every day), choose a priority and write a template, for example:

   ```
   Sorry I missed your call {{contact_name}}! I'm at work until {{time}}. I'll call you back soon!
   ```

3. Back on the home screen, enter a test phone number and name and simulate a missed call to preview the resulting message.
4. Use **Settings** to turn auto-send on or off and change the default message.
