# Peri — Floor Plan to VR Walkthrough

Transform a 2D architectural floor plan into a shareable, browser-based VR walkthrough. Walk through rooms at human eye level on desktop or in a Meta Quest browser—no app install required.

## Quick start

```bash
npm install
cp .env.local.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000), upload a floor plan (PNG, JPG, WebP, or PDF), calibrate scale, and generate your tour.

## Environment variables

| Variable | Required | Description |
|----------|----------|-------------|
| `NEXT_PUBLIC_APP_URL` | Recommended | Public URL for share links (e.g. `https://your-app.vercel.app`) |
| `OPENAI_API_KEY` | Optional | Vision parsing of floor plans; uses demo layout if unset |
| `NEXT_PUBLIC_SUPABASE_URL` | Optional | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Optional | Supabase anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | Optional | Server-side Supabase access |

Without Supabase, tours are stored locally in `data/tours/` (gitignored).

## Supabase setup

1. Create a Supabase project.
2. Run the migration in [`supabase/migrations/001_tours.sql`](supabase/migrations/001_tours.sql).
3. Create a storage bucket named `plans` (private).
4. Add env vars to `.env.local` and Vercel.

## Share a walkthrough

After publishing, you receive a link:

```
https://<your-domain>/t/<slug>
```

### Viewing instructions

- **Desktop**: Open the link → click the scene to capture the mouse → **WASD** to walk, mouse to look.
- **Meta Quest**: Open the same URL in the **Quest Browser** → tap **Enter VR**.
- **Share**: Use **Copy link** on the tour page; recipients need no account or install.

## Deploy to Vercel

```bash
npx vercel
```

Set environment variables in the Vercel dashboard. Set `NEXT_PUBLIC_APP_URL` to your production domain.

## Tech stack

- Next.js 16 · React Three Fiber · drei · WebXR (`@react-three/xr`)
- Optional OpenAI vision for floor plan parsing
- Optional Supabase for production storage

## Project structure

- `src/app/` — Pages and API routes
- `src/components/viewer/` — 3D scene, first-person controls, WebXR
- `src/lib/floorplan/` — Parsing schema and vision integration
- `src/lib/scene/` — 2D plan → 3D scene builder
- `src/lib/db/` — Tour persistence (Supabase or local files)
