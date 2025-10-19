# 🚀 Quick Start Guide

## Step 1: Install Dependencies

Open PowerShell in the project folder and run:

```powershell
npm install
```

This will download all required packages (React Native, Expo, Navigation, etc.)

## Step 2: Start the App

```powershell
npm start
```

You'll see a QR code and options like:
- Press **w** to open in web browser
- Press **a** for Android
- Press **i** for iOS

## Step 3: Use the App

### For Web (Easiest)
Just press **w** and the app will open in your browser!

### For Mobile
1. Install **Expo Go** app from App Store or Google Play
2. Scan the QR code with your phone camera
3. App will open in Expo Go

## 🎮 How to Use

### Create Your First Rule

1. Click **"📋 Manage Rules"** on home screen
2. Tap the blue **+** button (bottom right)
3. Fill in:
   - **Start Time**: 09:00
   - **End Time**: 17:00
   - **Days**: Select Mon-Fri (tap each day)
   - **Priority**: 5
   - **Message**: "Sorry I missed your call {{contact_name}}! I'm busy until {{time}}. I'll call back soon!"
4. Click **"➕ Create Rule"**

### Test Your Rule

1. Go back to home screen
2. In the **"🧪 Test Missed Call"** section:
   - Phone Number: +1234567890
   - Name: John Doe
3. Click **"Simulate Missed Call"**
4. You'll see a preview of the message that would be sent!

## 🎯 Tips

- **Multiple Rules**: Create rules for different times (morning, afternoon, evening, night)
- **Placeholders**: 
  - `{{contact_name}}` becomes the person's name
  - `{{time}}` becomes current time
- **Priority**: Higher priority rules (1-10) take precedence when multiple rules match
- **Auto-Send**: Go to Settings to enable/disable automatic sending

## 🧪 Run Tests

```powershell
npm test
```

## 📱 Features to Try

1. **Create multiple rules** for different time slots
2. **Toggle rules on/off** with the switch
3. **Check event history** on home screen
4. **Modify default message** in Settings
5. **Test with different phone numbers** and times

## ❓ Troubleshooting

### Port in Use
If you see "Port 8081 in use", just accept the alternative port (8082)

### Dependencies Error
Run:
```powershell
rm -r node_modules; rm package-lock.json; npm install
```

### App Won't Start
Make sure you're in the correct folder:
```powershell
cd C:\Users\HP\Desktop\smart_apologyApp
```

## 🎉 You're Ready!

The app is now running and ready to test. Have fun creating smart apology rules! 🚀
