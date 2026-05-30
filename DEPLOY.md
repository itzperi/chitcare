# Deploying Peri to Vercel

## One-time setup

1. Push this repo to GitHub (or connect your local folder in Vercel).
2. Import the project at [vercel.com/new](https://vercel.com/new).
3. Set environment variables:

| Name | Value |
|------|--------|
| `NEXT_PUBLIC_APP_URL` | `https://<your-project>.vercel.app` |
| `OPENAI_API_KEY` | Your OpenAI key (recommended for real floor plans) |
| `NEXT_PUBLIC_SUPABASE_URL` | Optional |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Optional |
| `SUPABASE_SERVICE_ROLE_KEY` | Optional |

4. Deploy. After deploy, update `NEXT_PUBLIC_APP_URL` to match your production domain and redeploy.

## CLI deploy

```bash
npx vercel
npx vercel --prod
```

## Demo tour (local)

```bash
npm run seed:demo
npm run dev
```

Open: `http://localhost:3000/t/demo-home`

## Shareable link format

```
https://<your-domain>/t/<slug>
```

Share this URL with clients. No install required.

### VR (Meta Quest)

1. Open the link in **Quest Browser**.
2. Tap **Enter VR** in the tour UI.

### Desktop

1. Open the link in Chrome, Edge, or Firefox.
2. Click the 3D view to lock the pointer.
3. **WASD** to walk, mouse to look.
