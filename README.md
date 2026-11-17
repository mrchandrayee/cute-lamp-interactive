# Cute Lamp — Interactive CSS & JavaScript Project

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/cute-lamp-interactive/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A runnable, responsive recreation of the **Cute Lamp** animation shown in the uploaded 5.17-second screen recording (720 × 1280, 30 fps).

## Run
1. Extract `cute-lamp-interactive.zip`.
2. Open `index.html` in Chrome, Firefox, Edge or Safari.
3. No npm install, build step or server is required.

Optional local server:
```bash
python3 -m http.server 8000
```
Open `http://localhost:8000`.

## What the video shows
- Heading: **Cute Lamp**
- A small sleepy desk lamp on a dark navy/purple background.
- The lamp begins switched off, with a dim grey shade and closed sleepy eyes.
- Pulling the hanging cord switches the lamp on.
- When on, the shade becomes lavender, the lamp's face smiles, a warm yellow light cone appears and a soft pool of light falls onto the floor.
- The code panel at the bottom is split into CSS and JS.

## Readable source code transcribed from the screen

### CSS fragment visible in the recording
```css
.light {
  opacity: 0;
  transition: opacity .12s;
  filter: drop-shadow(
    0 0 40px #ffe6a3
  );
}

.lamp.on .light {
  opacity: 1;
}
```

### JavaScript fragment visible in the recording
```js
// pull the cord to toggle
const lamp = $('.lamp')
const cord = $('.cord')

cord.onpointerdown = drag

function drag(e) {
  if (pull(e) > DETENT)
    lamp.classList.toggle('on')
}
```

The code preview is small, but these selectors, CSS declarations, comment, event assignment and toggle logic are readable. The runnable `app.js` expands the pointer handling with pointer capture, drag distance, touch support, keyboard support and a reset of the cord position. Those additions are reconstruction details, not claimed as verbatim source.

## Interactions included
- Pull/drag the cord down beyond the detent distance to toggle the light.
- Tap/click the cord to toggle it.
- Keyboard users can focus the cord and press Enter or Space.
- Footer button toggles the lamp as an alternate control.
- Warm glow, shade color, face expression and status label update together.
- Responsive layout and reduced-motion support.

## Project files
- `index.html` — lamp markup and accessible controls
- `styles.css` — lamp drawing, shade, glow cone, cord and responsive styling
- `app.js` — cord drag gesture and light toggle
- `README.md` — screen transcription and run instructions

## Accuracy and limitations
This is a screen-based recreation, not the original project repository. The video displays a running animation and a small CSS/JS preview, not a full source editor or complete original files. The visible fragments are transcribed above; the lamp illustration and remaining project code are recreated from the video. No external image assets or backend are needed.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
