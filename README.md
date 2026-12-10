# 🔮 LinkedIn Future

Paste a LinkedIn profile URL → get an absurd, oddly-accurate AI prediction of your future
career, a cringe LinkedIn post you'll write, and your "2035 self". Chaotic loading, confetti,
shareable links.

**Stack:** Vite + React + TS + Tailwind + framer-motion + canvas-confetti · Supabase (Edge
Functions, Postgres, Storage) · Groq LLM · Apify scraper · Vercel.

---

## Local dev

```bash
npm install
cp .env.example .env     # fill in VITE_SUPABASE_URL + VITE_SUPABASE_ANON_KEY
npm run dev
```

Preview the result UI without a backend: visit **http://localhost:5173/demo**

---

## Backend setup (from zero)

### 1. Install the Supabase CLI & log in
```bash
brew install supabase/tap/supabase      # or: npm i -g supabase
supabase login
```

### 2. Create / link a project
Create a project at https://supabase.com/dashboard, then grab its **ref** (Project Settings → General):
```bash
supabase link --project-ref YOUR_PROJECT_REF
```

### 3. Push the database migration
```bash
supabase db push
```

### 4. Create the public `avatars` storage bucket
```bash
# Easiest: Dashboard → Storage → New bucket → name "avatars" → toggle "Public bucket".
# Or via SQL (Dashboard → SQL Editor):
#   insert into storage.buckets (id, name, public) values ('avatars','avatars',true);
```

### 5. Set the Edge Function secrets
```bash
supabase secrets set APIFY_TOKEN=your_apify_token
supabase secrets set APIFY_ACTOR_ID=dev_fusion~linkedin-profile-scraper   # swap for your actor
supabase secrets set LLM_API_KEY=your_groq_api_key
```
> `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are injected automatically — don't set them.

### 6. Deploy the Edge Function
```bash
supabase functions deploy predict
```

Test it:
```bash
curl -X POST "https://YOUR_PROJECT_REF.supabase.co/functions/v1/predict" \
  -H "Authorization: Bearer YOUR_ANON_KEY" \
  -H "Content-Type: application/json" \
  -d '{"url":"https://www.linkedin.com/in/some-id"}'
```

---

## Deploy the frontend to Vercel

```bash
npm i -g vercel
vercel          # first run: link/create the project
# In the Vercel dashboard → Settings → Environment Variables, add:
#   VITE_SUPABASE_URL      = https://YOUR_PROJECT_REF.supabase.co
#   VITE_SUPABASE_ANON_KEY = your anon key
vercel --prod
```
`vercel.json` already rewrites all routes to `index.html` so `/p/:id` share links work.

---

## How it works

1. `predict` extracts the `linkedin.com/in/<id>` public identifier.
2. Returns a cached row from `predictions` if one exists.
3. Else scrapes via Apify → **falls back to a mock profile if the scrape fails** (so live demos never die).
4. Trims the profile, mirrors the avatar into Storage (LinkedIn image URLs expire).
5. Asks Groq for strict JSON predictions (believable → stretch → unhinged, never mean).
6. Caches + returns. `/p/:id` reads the row directly via the anon key (public RLS select).

## Swapping the scraper

Different Apify actors expect different input. If yours doesn't accept `{ profileUrls: [...] }`,
edit the `body` in `supabase/functions/predict/index.ts` (`scrape()`), then redeploy.
