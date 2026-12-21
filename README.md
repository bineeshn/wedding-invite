# Meera & Arjun – Wedding Invitation (React + Vite + Tailwind)

## Run
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview
```

## Assets (public/)
- `opening-v6.webm` – door-opening intro video (plays muted, freezes on last frame, "Tap to Open" appears at ~3.2s)
- `desk-bg-doorway-v1.webp` – desktop backdrop. On screens >= 768px the invitation column is
  sized to exactly fit the dark doorway slot between the gold rails (measured from the image at load,
  with a 33.5% default). Phones use full width.

Replace either file with the same name to change them.

## Customising
Everything lives in `src/App.jsx`: couple photo URLs (`BRIDE_PHOTO_URL`, `GROOM_PHOTO_URL`) at the top,
initial blessings (`INITIAL_WISHES`), and the section text. Guestbook wishes are stored in the
visitor's browser (localStorage) only.
