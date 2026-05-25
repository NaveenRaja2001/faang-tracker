# FAANG Quest 🔥

A mobile-first PWA tracker for your 130-day FAANG + AWS SAA prep journey.

## Features

- 🔥 **Daily tasks** — DSA (2 hr) + AWS (1 hr) for every one of the 130 days, baked in
- ✅ **Streak tracking** — gamified, with motivational levels (Started → Beast mode → FAANG energy)
- 📅 **Calendar view** — 130-cell grid with phase progress bars
- ⛱️ **Skip days** — travel, weddings, sick days. Skips don't break your streak; they just push your end date
- 📈 **Stats** — current streak, longest streak, problems solved, % completion per phase
- 🎁 **Bonus content** — resume polish checklist, company-specific prep (Google/Meta/Amazon/Netflix/Apple), Never Split the Difference chapters
- 🔔 **Daily reminder** — opt-in browser notifications
- 📲 **PWA** — add to phone home screen, works offline
- 🎉 **Confetti** when you complete a day

All progress saved in `localStorage` on your device — no server, no signup, no data leaving your phone.

---

## 1-minute deploy to GitHub Pages

### Option A — drag-and-drop (easiest)

1. Create a new GitHub repo named `faang-tracker` (public).
2. Upload **all files in this folder** to the repo root (drag-and-drop in browser works).
3. Go to **Settings → Pages**.
4. Under "Source", pick **Deploy from a branch** → branch `main` → folder `/ (root)` → **Save**.
5. Wait ~1 minute. Your site is live at:
   `https://<your-github-username>.github.io/faang-tracker/`

### Option B — git CLI

```bash
cd faang-tracker
git init -b main
git add .
git commit -m "Initial FAANG Quest tracker"
gh repo create faang-tracker --public --source=. --remote=origin --push
# then enable Pages in repo settings as in Option A
```

---

## Use on your phone

1. Open the GitHub Pages URL in **Safari (iPhone) or Chrome (Android)**.
2. Tap the share icon → **Add to Home Screen**.
3. Open from your home screen — it now behaves like a native app (full screen, no browser chrome).
4. In the **Skip** tab, tap "Enable daily reminder" to opt into a 9 AM notification.

> **iPhone limitation:** notifications only fire while the PWA is open. For a true alarm, also set a recurring iOS Clock alarm at your study time.

---

## Daily flow

1. Open the app.
2. Read **Today** — your DSA task and AWS task are pre-filled for the current plan day.
3. Tap each task card to check it off.
4. When both are checked, the big "Complete Day N" button activates. Tap it → confetti 🎉 → pointer advances.
5. Streak grows. Motivation message updates.

### When you miss / will miss a day

- **Travel ahead of time** → Skip tab → schedule a future skip with reason
- **Just need today off** → Today tab → "Skip this day" button
- **Already missed several days** → the "behind by N days" alert appears on Today; pick: catch up extra today, retroactively skip, or push start date

---

## Folder structure

```
faang-tracker/
├── index.html       (app shell)
├── styles.css       (GenZ dark + vibrant gradient look)
├── plan.js          (all 130 days of tasks + motivational quotes + bonus content)
├── app.js           (logic — streak, render, skip, notifications)
├── manifest.json    (PWA metadata)
├── sw.js            (service worker for offline)
└── README.md        (you are here)
```

## Customize

- **Edit a day's task:** open `plan.js`, find the day, change `dsa:` or `aws:` strings.
- **Change start date:** Skip tab → Settings → Plan start date.
- **Reset progress:** Calendar tab → "🗑️ Reset all progress".
- **Add more motivational quotes:** append to the `QUOTES` array in `plan.js`.

## Tech

Vanilla HTML + CSS + JS. No build step. No frameworks. No tracking. ~30 KB total.

---

🔥 Don't break the chain. See you on Day 130.
