# Knight Scholar: Orchard Quest

A platform game for grades 1–10. Doors along the way open when you answer a Maths or English question.
It is plain HTML and JavaScript with no build step, and runs in desktop and mobile browsers.

**Play:** https://sivasankar-rajendran.github.io/knight-scholar/

## Controls

| Action | Keyboard | Phone / tablet |
|--------|----------|----------------|
| Move | ← → | ◀ ▶ |
| Jump (twice for a double jump) | ↑, W or PgUp | ▲ |
| Attack | Space | ⚔ |
| Answer a question | 1–4 or click | Tap |

## Install on a phone

- **Android (Chrome):** menu ⋮ → *Add to Home screen* / *Install app*
- **iPhone / iPad (Safari):** Share → *Add to Home Screen*

After the first visit it also works offline.

## Run locally

```
npx http-server -c-1
```

Open the address it prints. Opening `index.html` directly also works, but without install and offline support.

## Deploy

GitHub Pages serves the `main` branch: *Settings → Pages → Deploy from a branch → main / (root)*.
Every push to `main` updates the live site.
