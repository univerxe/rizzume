# LinkedIn Future — Design Spec

**Date:** 2026-12-10
**Context:** 90-minute hackathon. Working > perfect. Ship fast.

## What it is

A funny career-predictor web app. User pastes a LinkedIn profile URL, we scrape it,
feed it to an LLM, and reveal absurd-but-grounded predictions about their future career,
a cringe LinkedIn post they'll write, and their "2035 self" — with chaotic loading and
confetti.

## Stack

- **Frontend:** Vite + React + TypeScript, Tailwind, framer-motion, canvas-confetti. Deploy → Vercel.
- **Backend:** Supabase Edge Function `predict` (Deno), Postgres, Storage bucket `avatars`.
- **Scraper:** Apify LinkedIn profile actor via `run-sync-get-dataset-items`. Actor ID is a
  placeholder (`dev_fusion~linkedin-profile-scraper`) the user swaps.
- **LLM:** Groq, model `llama-3.3-70b-versatile`, OpenAI-compatible `/openai/v1/chat/completions`
  with JSON response format. `LLM_API_KEY` = Groq key.

## User flow

1. **Home** — bold headline "See your LinkedIn future", one URL input, one "Predict my future" button.
2. On submit → `POST predict { url }`.
3. **Loading (10–40s)** — shaking crystal ball 🔮, rotating fake status lines, flying emojis, glitch text.
4. **Result** — cards reveal one-by-one with staggered spring animation:
   - Profile (photo, name, headline, location)
   - Current experience (currentPosition / latest experience)
   - Predicted next career (title, company, year, one-line reason)
   - Predicted next LinkedIn post (cringe style)
   - "2035 you" (absurd but grounded)
   - Confetti on last card. Buttons: "Try another", "Copy share link".
5. **Share** — `/p/:public_identifier` loads the cached prediction from Supabase (anon select) and
   renders the same cards.

## Edge function `predict`

1. Parse `publicIdentifier` from `linkedin.com/in/<id>` URL.
2. Look up `predictions` by `public_identifier`. Cache hit → return it.
3. Cache miss → call Apify run-sync-get-dataset-items with the profile URL.
   - **On scraper failure or empty result → use a mock profile** so the live demo never dies.
4. Trim profile to: firstName, lastName, headline, profilePicture.url, location.parsed.city,
   currentPosition[0], experience (title, companyName, dates, description), about, topSkills,
   honorsAndAwards, certifications, languages, interests, connectionsCount. Drop the rest.
5. Download `profilePicture.url`, upload to `avatars` bucket (public). LinkedIn image URLs expire,
   so use the Supabase public URL. (If download fails, fall back to the original URL.)
6. Call Groq for strict JSON:
   `{ current_role, next_career: { title, company, year, reason }, next_post,
      future_2035: { title, description }, roast_line }`
   Personality: funny, grounded in real profile details. Escalate believable → stretch → unhinged.
   Never mean or offensive.
7. Insert row into `predictions`, return `{ public_identifier, profile, prediction, avatar_url }`.
8. CORS handled on all responses. Friendly error messages on failure.

## Database

```sql
create table predictions (
  id uuid primary key default gen_random_uuid(),
  public_identifier text unique,
  profile jsonb,
  prediction jsonb,
  avatar_url text,
  created_at timestamptz default now()
);
```
RLS enabled. Policy: public `SELECT`. Inserts only via the edge function's service-role key
(which bypasses RLS).

## Secrets / env

- Supabase secrets: `APIFY_TOKEN`, `LLM_API_KEY` (Groq), plus `APIFY_ACTOR_ID`.
- Frontend env: `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`.

## File layout

```
supabase/
  config.toml
  migrations/0001_init.sql
  functions/predict/index.ts
  functions/_shared/cors.ts
src/
  lib/supabase.ts
  lib/types.ts
  lib/mock.ts
  components/Loading.tsx
  components/Card.tsx
  components/ResultCards.tsx
  pages/Home.tsx
  pages/Shared.tsx
  App.tsx
  main.tsx
  index.css
```

## Non-goals (YAGNI)

- No auth, no user accounts.
- No rate limiting / abuse protection (hackathon).
- No retries/queues — single synchronous scrape call.
- No tests beyond a manual end-to-end demo.
