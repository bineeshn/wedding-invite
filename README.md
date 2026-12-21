# Sandra & Bineesh – Wedding Invitation

Traditional Kerala Hindu wedding invitation built with React, Vite, and Tailwind CSS.

## Local Development

```bash
npm install
npm run dev              # http://localhost:5173
npm run dev -- --host    # Expose on your local network for phone/tablet testing
npm run build            # Production build in dist/
npm run preview
```

## Project Structure

- `src/config/weddingConfig.js` – Couple names, wedding date, schedule, venue/calendar links, and `SKIP_OPENING_ANIMATION` toggle.
- `src/components/sections/` – Modular page sections (`IntroDoorOverlay`, `HeroSection`, `BlessingSection`, `StorySection`, `CountdownSection`, `EventsSection`, `FooterSection`, `FloatingControls`).
- `src/components/Ornaments.jsx` – Reusable Kerala-inspired ornamental dividers, frames, and motifs.
- `src/FallingJasmine.jsx` – Continuous falling jasmine petals & flowers canvas effect.
- `src/assets/` – Bundled WebP/WebM media assets (`opening-v6.webm`, `desk-bg-doorway-v1.webp`, and section illustrations).

## Hosting on GitHub Pages

`vite.config.js` is configured with `base: './'`, and `.github/workflows/deploy.yml` automatically builds and deploys `dist/` on pushes to `main` or `master`.

1. Push this repository to GitHub (note: GitHub Pages requires a **Public** repository on free GitHub plans).
2. Open your repository **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Once the workflow finishes, your invitation will be live at `https://<your-username>.github.io/<repo-name>/`.
