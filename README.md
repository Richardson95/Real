# For Tinuade & Emma 💖

A little love site — a date invitation to Cactus Restaurant, Victoria Island,
followed by a love letter, with our photos, music, hearts and flowers everywhere.

## Run it (to show Tinuade 🥰)

```bash
npm install      # first time only
npm run dev      # opens at http://localhost:5173
```

To build a shareable version:

```bash
npm run build    # output goes to /dist
npm run preview  # preview the built site
```

## What's inside

- **Page 1 — The Invitation:** asks Tinuade to a date at Cactus Restaurant on the
  13th or 20th of June. The **No** button playfully runs away (5 times, hovering
  near Yes) and then surrenders to "Yes" 💕. Saying yes triggers ~10 seconds of
  confetti, balloons and raining hearts, then the confirmation with the
  restaurant and Victoria Island location.
- **Page 2 — The Love Letter:** a heartfelt message to Tinuade and Emma, moving
  photo polaroids, a cycling hero photo, reasons I love you, and a special note
  for Emma's day out.
- **Music:** our song plays after she says yes (floating 🎵 button to play/pause).

## Photos

Your pictures live in `public/photos` (`p1.jpg`…`p18.jpg`), copied from `Image-our`.
To add or change photos, drop new `pN.jpg` files there and update the count in
`src/data/photos.ts`.

Built with Vite + React + TypeScript + Framer Motion. Made with all my love. 🌹
