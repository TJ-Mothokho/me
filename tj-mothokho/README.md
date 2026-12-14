# Portfolio

A single-page React + Vite portfolio. All content lives in `src/data/portfolio.json`.

## Edit content

- **Profile photo:** put your photo in `public/` (for example `public/me.jpg`) and set `profile.image.src` to `/me.jpg`. A 4:5 portrait crops best.
- **Sections:** add, edit or remove objects in `projects`, `experience`, `education`, `certifications` and `skills`. Set a section's `enabled` to `false` in `sections` to hide it.
- **Dates:** `YYYY-MM`. A `null` end date shows as Present.

## Project pages

Every project opens at `#project-<id>` (for example `#project-atlegang-medicare`). Add to a project in `portfolio.json`:

- `links`: for example `{ "label": "Repository", "url": "https://github.com/..." }` and `{ "label": "Live site", "url": "https://..." }`
- `image`: optional card cover, `{ "src": "/projects/<id>/cover.png", "alt": "..." }`
- `article`: the write-up, as a list of blocks:
  - `{ "type": "heading", "text": "..." }`
  - `{ "type": "text", "text": "..." }`
  - `{ "type": "list", "items": ["...", "..."] }`
  - `{ "type": "image", "src": "/projects/<id>/screen-1.png", "alt": "...", "caption": "..." }`

Put screenshots in `public/projects/<id>/`.

## Accent colour

Change `--accent` (light and dark values) at the top of `src/index.css`.

## Scripts

`npm run dev`, `npm run build`, `npm run lint`
