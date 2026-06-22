# The Phoenix — Digital Portfolio (Static)

A personal portfolio website for **The Phoenix** publication (AY 2025–2026), built with plain HTML, CSS, and JavaScript. No build tools, no frameworks, no `npm install` — just open `index.html` in a browser.

**Member:** Posadas, Daniel C.
**Position:** Literary Writer
**Institution:** City College of Angeles

---

## Quick Start

1. Download or clone this repository
2. Add your images to the `images/` folder (see below)
3. Open `index.html` in any browser — done

No terminal. No installation. It just works.

---

## File Structure

```
the-phoenix-portfolio/
├── index.html          ← The portfolio (open this)
├── style.css           ← All styling, animations, print rules
├── script.js           ← Scroll animations & navigation
├── README.md           ← You are here
└── images/
    ├── profile/
    │   └── id-photo.jpg
    ├── outputs/
    │   ├── output1.png
    │   ├── output2.png
    │   └── ... through output17.png
    └── events/
        ├── cule1.jpg, cule2.jpg, cule3.jpg
        ├── palabras1.jpg, palabras2.jpg
        ├── luminaria1.jpg, luminaria3.jpg, luminaria3.jpg
        ├── GAX.jpg
        └── GAX5.jpg
```

---

## Adding Your Images

Place your files in the `images/` folder with these exact names:

| Image | Path |
|---|---|
| Profile ID photo | `images/profile/id-photo.jpg` |
| Published outputs 1–17 | `images/outputs/output1.png` through `output17.png` |
| Culeguran 26 photos | `images/events/cule1.jpg`, `cule2.jpg`, `cule3.jpg` |
| Siete Palabras photos | `images/events/palabras1.jpg`, `palabras2.jpg` |
| Luminaria Night photos | `images/events/luminaria1.jpg`, `luminaria2.jpg`, `luminaria3.jpg` |
| General Assembly X | `images/events/GAX.jpg` |
| General Assembly X.5 | `images/events/GAX5.jpg` |

Image names are case-sensitive. Use `.jpg` or `.png` — just update the file extension in `index.html` if needed.

---

## Editing Content

All content is directly in `index.html`. No build step required — save and refresh.

| What to edit | Where |
|---|---|
| Name, position, membership | Section 1 (`#profile`) |
| Output screenshots | Section 2 (`#outputs`) — change `src` attributes |
| Event descriptions & photos | Section 3 (`#events`) |
| Assembly photos | Section 4 (`#assemblies`) |
| Reflection essay | Section 6 (`#reflection`) |

---

## Customizing Colors

Open `style.css` and change the CSS variables at the top:

```css
:root {
  --bg: #F7F5F2;         /* Page background */
  --primary: #111111;     /* Main text */
  --secondary: #555555;   /* Secondary text */
  --accent: #B8860B;      /* Gold accent */
  --muted: #999999;       /* Muted text */
  --border: #E5E5E5;      /* Borders */
  --card: #FFFFFF;        /* Card backgrounds */
}
```

---

## PDF Export

1. Open `index.html` in **Chrome** or **Edge**
2. Press `Ctrl+P` (or `Cmd+P` on Mac)
3. Set destination to **"Save as PDF"**
4. Paper size: **A4**, margins: **Default**
5. Check **"Background graphics"**
6. Click **Save**

Each section automatically starts on a new page. Navigation and footer are hidden in print.

---

## Deploying to GitHub Pages

1. Push this folder to a GitHub repository
2. Go to **Settings** → **Pages**
3. Under "Source", select **"Deploy from a branch"**
4. Choose **`main`** branch, **`/ (root)`** folder
5. Click **Save**

Your site will be live at `https://your-username.github.io/repository-name/` within a minute.

---

## Features

- **Scroll animations** — sections fade and slide in as you scroll (CSS + Intersection Observer)
- **Sticky navigation** with scroll spy, auto-hide, and animated underlines
- **Reading progress bar** (gold, top of page)
- **CSS masonry layout** for published outputs (1 → 2 → 3 columns)
- **Timeline layout** for events with animated gold dots
- **Drop cap** and **pull quote** in the reflection section
- **Print-optimized** — A4 page breaks, no nav/footer, no animations
- **Responsive** — works on mobile, tablet, and desktop
- **Paper texture** background via inline SVG
- **Ornamental dividers** and editorial design elements
- **Zero dependencies** — no frameworks, no build tools, no package.json

---

## Technologies

- HTML5
- CSS3 (custom properties, flexbox, grid, CSS columns, media queries)
- Vanilla JavaScript (Intersection Observer, scroll events)
- Google Fonts (Playfair Display + Inter)

---

## License

This project is for personal/academic use as part of The Phoenix publication portfolio requirements.