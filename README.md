# Birthday Surprise Website for Sakshi

An interactive, dreamy, 10-screen digital birthday surprise built with pure **HTML5, CSS3, and Vanilla JavaScript** (zero frontend frameworks, works both by opening `index.html` directly and on any static web host).

---

## Project Structure

```text
e:\birthdayspecial\
├── index.html                  # Main 10-screen interactive birthday journey
├── qr-card.html                # Print-ready physical QR invitation card
├── css/
│   ├── style.css               # Design tokens, glassmorphism, all 10 screens
│   ├── animations.css          # Keyframes, transitions, particles & micro-interactions
│   └── responsive.css          # Mobile/tablet/desktop polish + reduced motion
├── js/
│   ├── config.js               # Single editable file for ALL text, photos, notes & URLs
│   ├── utils.js                # Ambient particles, butterflies, cursor, confetti & audio
│   ├── gallery.js              # Scrapbook Polaroid grid, timeline toggle & lightbox
│   ├── interactions.js         # Cake, Happiness Jar, gifts, quiz, scratch card, letter, fireworks
│   └── main.js                 # Loading veil, journey state machine, HUD & navigation
├── assets/
│   ├── photos/                 # sakshi-01.jpg .. sakshi-06.jpg (replace with real photos)
│   ├── music/                  # Optional birthday-theme.mp3 (built-in music box fallback included)
│   ├── icons/favicon.svg       # Custom heart/sparkle favicon
│   └── images/qr-placeholder.svg # Placeholder until your real hosted URL QR is added
└── README.md
```

---

## What's Inside (10 Connected Screens)

1. **The Secret Birthday Invitation** — Animated wax-sealed envelope with sparkles and a cinematic unlock transition.
2. **Welcome to Her Special World** — Animated greeting, date-aware badge, and an explicit Play/Pause Music card with volume control.
3. **The Birthday Celebration** — Interactive layered cake with 5 clickable flickering candles, curling smoke particles, glowing cake aura, bunting garland, rising golden sparkles, poppable balloons, animated `"Happy Birthday, Sakshi!"` typography, massive multi-wave confetti explosion, and Replay button.
4. **Her Memory Gallery (Unlimited Photos)** — Default **Hanging Strings** mode with Polaroids clipped to fairy-light wires in two continuously moving alternating marquee rows (pauses on hover/touch!), plus switchable Scrapbook Grid and Timeline views, full-screen lightbox preview, and graceful missing-image fallbacks. Add unlimited photos in `gallery.photos` inside `js/config.js`.
5. **The Happiness Jar** — Shakeable translucent glass jar filled with 22 non-repeating positive notes, each randomly paired with one of **5 cute animated kawaii characters** (Blush Teddy, Dreamy Bunny, Cream Kitten, Sunny Puppy, Starlight Cloud) and floating sparkles.
6. **Mystery Gift Boxes** — Three realistically wrapped pastel presents (polka dots, satin stripes, gold starlight foil) with distinct opening animations, flying burst icons, glowing light beams, and unique inline SVG reveal illustrations.
7. **Your Birthday Dream Quiz** — Five personal, lighthearted dream/wish questions (travel, gift style, happiness, superpower, adventure) with zero wrong answers, dynamic **personalized gift recommendations**, and an interactive bonus surprise gift reveal.
8. **Scratch-to-Reveal Surprise** — Brushed metallic gold/rose-pink HTML5 Canvas scratch card with live sparkling cursor/touch particles, illustrated birthday cake charm underneath, confetti explosion at 45%, and Replay option.
9. **The Birthday Letter** — Tactile wax-sealed parchment envelope opening to a handwritten typewriter reveal (with Show Full Letter, Replay Typing, and Fold Back).
10. **The Final Surprise** — Grand twilight night sky with multi-position festival fireworks (peony, double-ring, heart burst, golden willow cascades), comet trails, floating balloons, glowing hearts, blossom petals, large glowing **`HAPPY BIRTHDAY SAKSHI!`** typography, cinematic typewriter closing message, miniature animated birthday cake illustration, and subtle music-beat firework synchronization.

---

## 1. How to Run Locally

- **Quickest:** Double-click `index.html` to open it in Chrome, Edge, Safari, or Firefox. Because this project uses classic ordered `<script>` tags (not blocked `file://` ES modules), every interactive feature works directly from disk.
- **Recommended local server (optional):**
  - VS Code **Live Server** extension → right-click `index.html` → *Open with Live Server*
  - Or run in terminal inside `e:\birthdayspecial`:
    ```bash
    python -m http.server 8080
    ```
    Then visit `http://localhost:8080`.

---

## 2. How to Add or Replace Sakshi's Photos

1. Open `assets/photos/`.
2. Replace `sakshi-01.jpg` through `sakshi-06.jpg` with real photos using the **exact same filenames** (no code edits required!).
3. To write real personal captions, adjust card tilts, or add more photos, edit `gallery.photos` inside `js/config.js`.
4. Recommended size: square or portrait (roughly `4:4.4`), under ~1.5 MB per image so it loads quickly on mobile phones.

---

## 3. How to Change Birthday Messages

Open **`js/config.js`**. Every single customizable string lives in that one file:
- `recipientName` & `birthdayMonthDay` (`"MM-DD"` format for birthday-day badge)
- `invitation`, `welcome`, `celebration`
- `gallery.photos` (image paths, labels, captions)
- `jar.notes` (add or edit any number of positive notes)
- `gifts` (wish, compliments list, hidden message)
- `quiz.questions` (questions, choices, feedback)
- `scratch.hiddenMessage`
- `letter.content`
- `finale.paragraphs`

---

## 4. How to Add Background Music

1. Place your chosen instrumental MP3 file at:
   ```text
   assets/music/birthday-theme.mp3
   ```
2. Update `music.title` in `js/config.js` if you'd like the displayed track name changed.
3. No file yet? The site automatically plays a soft, built-in **Web Audio API Music Box melody** when Play is clicked — respecting browser autoplay rules cleanly.

---

## 5. How to Deploy for Free

Since this is a pure static site with zero build steps, deploying takes about 2 minutes:

- **Netlify Drop (easiest):**
  1. Go to https://app.netlify.com/drop
  2. Drag the entire `e:\birthdayspecial` folder onto the page.
  3. Copy your live public URL (e.g. `https://your-site-name.netlify.app`).
- **GitHub Pages:**
  1. Push this folder to a GitHub repository.
  2. Open **Settings → Pages → Deploy from branch (`main` / root)**.
  3. Copy your live `https://<username>.github.io/<repo>/` URL.
- **Vercel / Cloudflare Pages:** Upload or connect the repository with no build command and output directory `/`.

---

## 6. How to Generate the Final Scannable QR Code

> **Important:** No fake or localhost QR code has been embedded. Generate the QR code **only after** you have your real live `https://` URL.

Once you have your public URL:
1. Paste your live URL into `qr.publicUrl` inside `js/config.js`.
2. Generate a clean, high-contrast QR image for that exact URL (either ask me to generate it with Python/Node once you share your live URL, or use a trusted QR generator with PNG export at `>= 800×800 px`).
3. Save the PNG as:
   ```text
   assets/images/birthday-qr.png
   ```
4. Open **`qr-card.html`** in your browser — it automatically replaces the placeholder with your real QR code and displays the invitation copy:
   > "A little surprise, made just for you.
   > Scan to unlock your birthday magic. 🎀
   > Happy Birthday, Sakshi!"
5. Click **Print / Save PDF Card** (the instruction panel hides automatically when printing).
6. **Always test scanning the printed or displayed QR code with a phone camera** before giving it to Sakshi!

