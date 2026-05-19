# Birthday Website

A personal birthday celebration website built with **React**, **Vite**, **TypeScript**, and **Tailwind CSS**. It includes photo galleries, memory albums, video sections, food favourites, hobbies, and a birthday countdown — designed to be shared publicly without bundling private photos or real names.

## Features

- **Home** — Welcome message, avatar carousel, and navigation cards
- **About** — Profile, movie-reel photo slider, favourites, and “super powers”
- **Birthday** — Countdown / birthday reveal with celebration gallery
- **Memories** — Albums (birthday, childhood, family, solo, friends, travel, fun) plus video section
- **Friends** — Friend group galleries
- **Food** — Favourite foods and funny food moments
- **Hobbies** — Talents and interests
- **Avatars** — Avatar collection showcase
- **Placeholder routes** — Love notes, playlist, and games (coming soon)

Optional **BirthdayGuard** can restrict routes until the birthday date (see `client/lib/config.ts`).

## Tech stack

| Layer | Technology |
|-------|------------|
| Frontend | React 18, React Router 6, Framer Motion |
| UI | Tailwind CSS, Radix UI, shadcn-style components |
| Build | Vite 6, TypeScript |
| Backend (dev) | Express (middleware in Vite dev server) |
| Deploy | Netlify (SPA + serverless functions) |

## Demo names (public repo)

Personal names are replaced with fictional ones for safe public hosting. Edit `client/lib/names.ts` to customise:

| Role | Demo name |
|------|-----------|
| Birthday girl (nickname) | Luna |
| Full name | Emma Clarke |
| First name | Emma |
| Best friend | Riley |
| Partner / creator | Alex |

## Media & privacy

**No personal photos or videos are committed.** The repo only includes:

- `public/placeholder.svg` — image placeholder
- `public/placeholder.mp4` — short dummy video (~3 KB)
- `public/favicon.ico`, `public/robots.txt`

`.gitignore` blocks any other files under `public/`. To use real media locally:

1. Add files to `public/` (e.g. `public/my-photo.jpg`).
2. Reference them in page data or set paths in `client/lib/media.ts`.
3. Do **not** commit those files — keep them local only.

## Prerequisites

- **Node.js** 18+ (20+ recommended)
- **npm** 9+

## Installation

```bash
git clone <your-repo-url>
cd "Birthday Website"
npm install
```

> **Note:** The project uses `legacy-peer-deps` (see `.npmrc`) because of a peer dependency mismatch between `@react-three/drei` and `@react-three/fiber`. Install works out of the box with the included `.npmrc`.

## Running locally

### Development server

```bash
npm run dev
```

Open [http://localhost:8080](http://localhost:8080).

The Vite dev server runs on port **8080** and proxies API routes to Express when configured.

### Production build

```bash
npm run build
```

Outputs:

- Client SPA → `dist/spa/`
- Server bundle → `dist/server/`

### Run production server

```bash
npm start
```

### Other scripts

| Command | Description |
|---------|-------------|
| `npm run typecheck` | TypeScript check |
| `npm run test` | Run Vitest tests |
| `npm run format.fix` | Format with Prettier |
| `npm run compress-images` | Optimise images in `public/` (local use) |
| `npm run build:optimized` | Compress images then build |

## Project structure

```
Birthday Website/
├── client/                 # React frontend
│   ├── App.tsx             # Routes
│   ├── components/         # UI + feature components
│   ├── lib/                # config, media, names, utils
│   └── pages/              # Route pages
├── server/                 # Express API (dev / build)
├── shared/                 # Shared types/utilities
├── public/                 # Static assets (placeholders only in repo)
├── scripts/                # Image optimisation scripts
├── netlify/                # Netlify functions
├── index.html
├── vite.config.ts
├── tailwind.config.ts
└── package.json
```

## Configuration

| File | Purpose |
|------|---------|
| `client/lib/config.ts` | Birthday guard on/off |
| `client/lib/media.ts` | `PLACEHOLDER_IMAGE`, `PLACEHOLDER_VIDEO` paths |
| `client/lib/names.ts` | Fictional display names |
| `client/lib/birthday-utils.ts` | Birthday date logic |
| `vite.config.ts` | Dev server port (8080), aliases |
| `netlify.toml` | Netlify build & redirects |

### Birthday guard

In `client/lib/config.ts`:

```ts
export let BIRTHDAY_GUARD_ENABLED = false; // set true before the real birthday
```

Uncomment `<BirthdayGuard>` in `client/App.tsx` to enable route protection before the birthday.

## Deployment (Netlify)

1. Connect the repository to Netlify.
2. Build command: `npm run build:client`
3. Publish directory: `dist/spa`
4. Functions directory: `netlify/functions` (see `netlify.toml`)

Environment variables are optional; see `dotenv` usage in the server if you extend the API.

## Customisation checklist

- [ ] Update names in `client/lib/names.ts` (and page copy if needed)
- [ ] Set birthday date in `client/lib/birthday-utils.ts`
- [ ] Add private images/videos to `public/` locally (do not commit)
- [ ] Enable `BIRTHDAY_GUARD_ENABLED` when ready
- [ ] Update `index.html` `<title>` and meta tags

## Licence

Private / personal project. All rights reserved unless you choose to open-source it.
