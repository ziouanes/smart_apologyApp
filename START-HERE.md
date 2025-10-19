# 🎯 GETTING STARTED - Simple 3-Step Guide

## Step 1️⃣: Install Everything (5 minutes)

Open PowerShell in this folder and type:

```powershell
npm install
```

☕ Wait for packages to download...

## Step 2️⃣: Start the App (1 minute)

```powershell
npm start
```

You'll see:
```
› Metro waiting on exp://...
› Press w │ open web
```

## Step 3️⃣: Open the App

Press the **w** key on your keyboard → App opens in browser! 🎉

---

## 🎮 Your First Test

Once the app opens:

1. **See the home screen** with "Smart Auto Apology" title
2. **Click "Simulate Missed Call"** button
3. **A message preview appears!** 📱

That's it! The app is working! ✅

---

## 🚀 Create Your First Rule

1. Click **"📋 Manage Rules"**
2. Click the blue **+ button** (bottom right)
3. Fill in:
   ```
   Start Time: 09:00
   End Time:   17:00
   Days:       Mon, Tue, Wed, Thu, Fri (tap each)
   Priority:   5
   Message:    Sorry {{contact_name}}! I'm at work until {{time}}
   ```
4. Click **"➕ Create Rule"**
5. Go back home and test again!

---

## 📊 What Each Screen Does

### 🏠 Home Screen
- Simulate missed calls
- View event history
- Quick access to other screens

### 📋 Rules Screen
- See all your rules
- Toggle them on/off
- Edit or delete rules
- Add new rules with + button

### ➕ Add Rule Screen
- Set time range
- Pick days of week
- Set priority (1-10)
- Write message template

### ⚙️ Settings Screen
- Enable/disable auto-send
- Set default message
- App preferences

---

## 🎨 Message Templates

Use these placeholders in your messages:

- **{{contact_name}}** → Person's name
- **{{time}}** → Current time

Example:
```
"Hi {{contact_name}}! Sorry I missed your call. 
I'm busy until {{time}}. Talk soon!"
```

Becomes:
```
"Hi John Doe! Sorry I missed your call. 
I'm busy until 3:30 PM. Talk soon!"
```

---

## ✅ Quick Checklist

- [ ] Ran `npm install`
- [ ] Ran `npm start`
- [ ] Pressed 'w' to open web
- [ ] Clicked "Simulate Missed Call"
- [ ] Saw message preview
- [ ] Created first rule
- [ ] Tested the rule

---

## 🆘 Need Help?

### Nothing happens when I run npm start?
Make sure you're in the right folder:
```powershell
cd C:\Users\HP\Desktop\smart_apologyApp
```

### Port already in use?
Just type 'y' to use a different port (8082 or 8083)

### Want to see if everything works?
Run the tests:
```powershell
npm test
```
You should see: ✅ All tests passed!

---

## 🎉 You're All Set!

The app is running and you can:
- ✅ Create rules for different times
- ✅ Test with simulated calls
- ✅ See message previews
- ✅ View event history
- ✅ Toggle rules on/off

**Have fun! 🚀**

---

**Pro Tip**: Open QUICKSTART.md for more detailed instructions!
