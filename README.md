# Zelig_Design-V2

Zelig Light redesign — interactive prototype as a mobile web demo.

**Live demo:** https://yh5050.github.io/Zelig_Design-V2/

Open it on iPhone Safari. For a full-screen experience, choose Share → Add to Home Screen.

## Try it

- Hold the mic at the bottom right and speak (simulated transcript), then release.
- Or tap the middle of the input bar: the request types itself — tap the send button.
- Swipe the card up and down to see the other match. Tap the input bar again on the result to try follow-ups (拿铁 → only Evan, 周日 → no match). ✕ returns home.

## What's here

- `public/prototype.html` — the prototype from the Claude Design canvas "Zelig · Light 重设计", with `mia.jpg` and `evan.jpg` beside it. All drawing and interaction is in this file.
- `index.html`, `src/` — a thin mobile wrapper: fits the 393 × 852 prototype to the screen, respects iOS safe areas and Safari's toolbars, blocks page bounce and pinch zoom.
- `.github/workflows/deploy.yml` — builds with Vite and deploys to GitHub Pages on every push to `main`.

## Develop

```bash
npm install
npm run dev      # local preview
npm run build    # production build into dist/
```

Demo only: voice is a preset transcript, the two people are sample profiles, and nothing is recorded, uploaded or sent.
