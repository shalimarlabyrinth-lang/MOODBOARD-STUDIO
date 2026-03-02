# 🏗️ Mood Board Studio — Deployment Guide

A professional design reference tool for 3D visualization studios.

---

## ⚡ Deploy in 10 Minutes (Free — Vercel)

### Step 1 — Install Node.js
Download from: https://nodejs.org (choose LTS version)

### Step 2 — Create a GitHub Account
Go to: https://github.com and sign up (free)

### Step 3 — Create a New Repository
1. Click the **+** button → New repository
2. Name it: `moodboard-studio`
3. Keep it **Public**
4. Click **Create repository**

### Step 4 — Upload the Files
Drag and drop the entire `moodboard-studio` folder into GitHub,
OR use the GitHub Desktop app (easier): https://desktop.github.com

Your folder structure should look like:
```
moodboard-studio/
  src/
    App.jsx
    index.js
  public/
    index.html
  package.json
```

### Step 5 — Deploy on Vercel (free)
1. Go to: https://vercel.com
2. Sign up with your GitHub account
3. Click **Add New Project**
4. Select your `moodboard-studio` repository
5. Click **Deploy** — that's it!

✅ In 2-3 minutes you'll get a live link like:
**https://moodboard-studio.vercel.app**

---

## 📱 How to Share with Clients

Once deployed, share links like this via WhatsApp:

**Option A — Client enters code themselves:**
```
Hi! Here is your design reference board.
Open this link and enter your code: VILLA-042
👉 https://moodboard-studio.vercel.app
```

**Option B — Direct link (easiest for client):**
```
Hi! Tap here to review your design references:
👉 https://moodboard-studio.vercel.app?board=VILLA-042
```
They tap the link → board opens automatically, no code needed.

---

## 🎨 Custom Domain (Optional)

Want it at your own URL like `references.yourstudio.com`?
1. Buy a domain at Namecheap or GoDaddy (~$12/year)
2. In Vercel → Settings → Domains → Add your domain
3. Follow the DNS instructions (5 minutes)

---

## 🔑 Add Your Anthropic API Key

For the AI image search feature to work in production:
1. Get your API key at: https://console.anthropic.com
2. In Vercel → Your Project → Settings → Environment Variables
3. Add: `REACT_APP_ANTHROPIC_KEY` = your key

Then update the fetch call in App.jsx to include:
```javascript
headers: {
  "Content-Type": "application/json",
  "x-api-key": process.env.REACT_APP_ANTHROPIC_KEY,
  "anthropic-version": "2023-06-01"
}
```

---

## 💡 Tips

- Boards are saved in the browser's local storage
- Each board gets a unique code (e.g. VILLA-042)
- Clients can use it on their phone — no app download needed
- The feedback summary with AI brief is instant once client submits

---

Built for 3D visualization studios.
