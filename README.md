# 💍 Premium Wedding Invitation Template
**Version 1.0 — By Premium Wedding Co.**

A fully-featured, production-ready luxury wedding invitation website template with 4 color themes, dark/light mode, scroll animations, background music, RSVP form, guestbook, and more.

---

## 📁 File Structure

```
WI/
├── index.html          ← Main page (edit content here)
├── assets/             ← Photos & images (replace with real ones)
│   ├── groom.jpg
│   ├── bride.jpg
│   └── gallery-1.jpg … gallery-6.jpg
├── css/
│   ├── style.css       ← Core layout & components
│   ├── themes.css      ← 4 color themes × 2 modes
│   └── animations.css  ← All motion & transitions
└── js/
    ├── main.js         ← Core logic (countdown, RSVP, gallery…)
    ├── animations.js   ← Scroll effects & micro-interactions
    ├── music.js        ← Background music controller
    └── themes.js       ← Theme & dark/light mode switcher
```

---

## ✏️ Quick Customization Guide

### 1. Names & Date
Open `index.html` and find:
```html
<!-- CUSTOMIZE: Names -->
<span class="name-groom">Sebastian</span>
<span class="name-bride">Amelia</span>
```
Replace `Sebastian` and `Amelia` with the couple's names.

### 2. Wedding Date (Countdown Timer)
Open `js/main.js`, find:
```js
/* ← CUSTOMIZE: Change wedding date here */
const WEDDING_DATE = new Date('2026-06-14T10:00:00');
```
Change to the real date in ISO format: `YYYY-MM-DDTHH:MM:SS`

### 3. Venue & Event Details
In `index.html`, find the **Events Section** and update:
- Ceremony & reception venue names
- Dates and times
- Google Maps links

### 4. Photos
Replace files in `assets/` with real couple photos:
- `assets/groom.jpg` — groom portrait (260×340px recommended)
- `assets/bride.jpg` — bride portrait (260×340px recommended)
- `assets/gallery-1.jpg` through `gallery-6.jpg` — gallery photos

### 5. Love Story Timeline
Find the **Timeline Section** in `index.html`:
```html
<div class="timeline-item left reveal-left">
  <div class="timeline-year">2019</div>
  <h3 class="timeline-title">First Meeting</h3>
  <p class="timeline-text">...</p>
```
Edit years, titles, and text for the couple's real story.

### 6. RSVP Deadline
Find in `index.html`:
```html
Please let us know by <strong>1st May 2026</strong>
```

### 7. Gift/Registry Details
Find the **Gifts Section** and update:
- Bank name, account number, account holder name
- Honeymoon fund links
- Wishlist links

### 8. Color Theme (Default)
Open `index.html`, find the `<html>` tag:
```html
<html lang="en" data-theme="luxury" data-mode="light">
```
Change `data-theme` to one of: `luxury` | `floral` | `minimalist` | `traditional`
Change `data-mode` to: `light` | `dark`

### 9. Background Music
Replace the audio source in `index.html`:
```html
<audio id="bg-music" loop>
  <source src="YOUR_MUSIC_FILE.mp3" type="audio/mpeg" />
</audio>
```
Place the `.mp3` file in `assets/` and update the `src` path.

---

## 🎨 Color Themes

| Theme | Primary | Style |
|-------|---------|-------|
| **Luxury** | Gold & Obsidian | Opulent, cinematic, timeless |
| **Floral** | Rose & Mauve | Romantic, feminine, garden wedding |
| **Minimalist** | Sage & Linen | Clean, modern, Scandi-inspired |
| **Traditional** | Navy & Champagne | Classic, formal, elegant |

Each theme supports both **Light** and **Dark** modes — giving you **8 total visual variants** from one template.

---

## ⚡ Features

| Feature | Details |
|---------|---------|
| 🎨 4 Color Themes | Switchable in real-time via UI |
| 🌙 Dark / Light Mode | Auto-detects system preference |
| ⏱ Live Countdown | Real-time to wedding day |
| 📜 Love Story Timeline | Animated scroll reveal |
| 🗓 Events Section | Ceremony, Reception, Pre-wedding |
| 📸 Photo Gallery | Filter tabs + Lightbox viewer |
| 📩 RSVP Form | With validation & success state |
| 🎁 Gift Registry | Bank transfer + wishlist links |
| 💬 Guestbook | Live wish submission + localStorage |
| 🎵 Background Music | Autoplay on scroll, fade in/out |
| ✨ Micro-animations | Tilt, sparkle, ripple, parallax |
| 📱 Mobile Responsive | Mobile-first, hamburger menu |
| ♿ Accessible | ARIA labels, keyboard navigation |
| 🚀 No dependencies | Pure HTML + CSS + Vanilla JS |

---

## 🌐 Deploying

This template is a **single static site** — no server needed. Deploy to:
- **Netlify** (drag & drop the `WI/` folder)
- **Vercel** (connect GitHub repo)
- **GitHub Pages** (push to repo, enable Pages)
- **Any web host** (upload via FTP/cPanel)

---

## 📝 License

This template is for **commercial use** as a digital product sale.  
Buyer may use for **unlimited client projects**.  
Resale of the template itself is **not permitted**.

---

*Made with love ♡ — Premium Wedding Templates*
