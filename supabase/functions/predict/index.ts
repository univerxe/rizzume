// Supabase Edge Function: predict
// Scrape a LinkedIn profile (Apify) -> trim -> store avatar -> Groq prediction -> cache -> return.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SERVICE_ROLE = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const APIFY_TOKEN = Deno.env.get("APIFY_TOKEN") ?? "";
// Actor format: "<username>~<actor-name>". Default = harvestapi/linkedin-profile-scraper.
const APIFY_ACTOR_ID = Deno.env.get("APIFY_ACTOR_ID") ?? "harvestapi~linkedin-profile-scraper";
const LLM_API_KEY = Deno.env.get("LLM_API_KEY") ?? "";
const GROQ_MODEL = "openai/gpt-oss-120b";

const admin = createClient(SUPABASE_URL, SERVICE_ROLE);

// ---- helpers ---------------------------------------------------------------

function extractPublicId(url: string): string | null {
  const m = url.match(/linkedin\.com\/in\/([^/?#]+)/i);
  return m ? decodeURIComponent(m[1]).toLowerCase() : null;
}

// Mock profile so a live demo never dies when the scraper is blocked.
function mockProfile(id: string) {
  return {
    firstName: "Alex",
    lastName: "Rivera",
    headline: "Senior Synergy Architect | Thought Leader | Passionate about Growth",
    avatar: "",
    city: "San Francisco",
    currentPosition: {
      title: "Senior Synergy Architect",
      companyName: "Nebula Dynamics",
      dates: "2022 — Present",
      description: "Driving cross-functional alignment and leveraging core competencies.",
    },
    experience: [
      { title: "Senior Synergy Architect", companyName: "Nebula Dynamics", dates: "2022 — Present" },
      { title: "Growth Ninja", companyName: "HyperScale Labs", dates: "2019 — 2022" },
    ],
    about: "Passionate about synergy, disruption, and turning coffee into KPIs.",
    topSkills: ["Synergy", "Thought Leadership", "Buzzwords", "LinkedIn"],
    honorsAndAwards: [],
    certifications: [],
    languages: ["English"],
    interests: ["Startups", "Public speaking"],
    connectionsCount: 500,
    _mock: true,
    _id: id,
  };
}

// Trim the raw Apify item down to what we need.
function trimProfile(raw: any) {
  const exp = Array.isArray(raw?.experience) ? raw.experience : [];
  return {
    firstName: raw?.firstName,
    lastName: raw?.lastName,
    headline: raw?.headline,
    avatar: raw?.profilePicture?.url ?? raw?.photo ?? raw?.profilePic ?? "",
    city: raw?.location?.parsed?.city ?? raw?.location?.linkedinText ?? raw?.addressWithCountry ?? raw?.location,
    currentPosition: Array.isArray(raw?.currentPosition)
      ? raw.currentPosition[0]
      : raw?.currentPosition ?? null,
    experience: exp.slice(0, 5).map((e: any) => ({
      title: e?.title ?? e?.position,
      companyName: e?.companyName ?? e?.company ?? e?.subtitle,
      dates: e?.caption ?? e?.dates ?? e?.duration,
      description: e?.description,
    })),
    about: raw?.about,
    topSkills: raw?.topSkills ?? raw?.skills ?? [],
    honorsAndAwards: raw?.honorsAndAwards ?? [],
    certifications: raw?.certifications ?? [],
    languages: raw?.languages ?? [],
    interests: raw?.interests ?? [],
    connectionsCount: raw?.connectionsCount ?? raw?.connections,
  };
}

async function scrape(profileUrl: string): Promise<any | null> {
  if (!APIFY_TOKEN) return null;
  const endpoint = `https://api.apify.com/v2/acts/${APIFY_ACTOR_ID}/run-sync-get-dataset-items?token=${APIFY_TOKEN}`;
  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      // Input shape for harvestapi~linkedin-profile-scraper.
      body: JSON.stringify({
        profileScraperMode: "Profile details no email ($4 per 1k)",
        queries: [profileUrl],
      }),
    });
    if (!res.ok) return null;
    const items = await res.json();
    return Array.isArray(items) && items.length ? items[0] : null;
  } catch {
    return null;
  }
}

async function storeAvatar(id: string, srcUrl: string): Promise<string | null> {
  if (!srcUrl) return null;
  try {
    const img = await fetch(srcUrl);
    if (!img.ok) return srcUrl;
    const bytes = new Uint8Array(await img.arrayBuffer());
    const contentType = img.headers.get("content-type") ?? "image/jpeg";
    const path = `${id}.jpg`;
    const { error } = await admin.storage
      .from("avatars")
      .upload(path, bytes, { contentType, upsert: true });
    if (error) return srcUrl;
    const { data } = admin.storage.from("avatars").getPublicUrl(path);
    return data.publicUrl;
  } catch {
    return srcUrl || null;
  }
}

async function generatePrediction(profile: any): Promise<any> {
  const currentYear = new Date().getFullYear();
  const system = `You are a witty fortune-teller for careers. Given a trimmed LinkedIn profile, invent a funny prediction grounded in the person's REAL details (their title, company, skills, about). Escalate: card 1-2 believable, then a stretch, then unhinged-but-affectionate. Be funny, never mean, never offensive, no slurs, nothing about protected characteristics. Keep it light and clearly a joke.

The current year is ${currentYear}. All predictions are about the FUTURE: next_career.year MUST be strictly greater than ${currentYear} (e.g. ${currentYear + 1} to ${currentYear + 4}). Never use a past or current year.

Return STRICT JSON only, matching exactly:
{
  "current_role": "one funny sentence describing what they actually do now",
  "next_career": { "title": "string", "company": "string", "year": number (> ${currentYear}), "reason": "one line, references a real detail" },
  "next_post": "a cringe LinkedIn post they'd write: start with 'I'm humbled to announce', use line breaks (\\n), emojis, and 3-4 hashtags at the end",
  "future_2035": { "title": "string", "description": "2-3 absurd-but-grounded sentences" },
  "roast_line": "one affectionate roast referencing a real profile detail"
}`;

  const user = `Profile JSON:\n${JSON.stringify(profile).slice(0, 6000)}`;

  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${LLM_API_KEY}`,
    },
    body: JSON.stringify({
      model: GROQ_MODEL,
      temperature: 0.9,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: system },
        { role: "user", content: user },
      ],
    }),
  });

  if (!res.ok) {
    const txt = await res.text();
    throw new Error(`LLM error: ${res.status} ${txt.slice(0, 200)}`);
  }
  const data = await res.json();
  const content = data?.choices?.[0]?.message?.content ?? "{}";
  const parsed = JSON.parse(content);
  // Guarantee the predicted year is in the future, whatever the model returned.
  const yr = Number(parsed?.next_career?.year);
  if (parsed?.next_career && (!Number.isFinite(yr) || yr <= currentYear)) {
    parsed.next_career.year = currentYear + 1 + Math.floor(Math.random() * 3);
  }
  return parsed;
}

// ---- handler ---------------------------------------------------------------

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "POST only" }, 405);

  try {
    const { url } = await req.json().catch(() => ({ url: "" }));
    const publicId = extractPublicId(url ?? "");
    if (!publicId) {
      return json(
        { error: "That doesn't look like a LinkedIn profile URL (linkedin.com/in/…)." },
        400
      );
    }

    // 1. Cache hit?
    const { data: cached } = await admin
      .from("predictions")
      .select("public_identifier, profile, prediction, avatar_url")
      .eq("public_identifier", publicId)
      .maybeSingle();
    if (cached) return json(cached);

    // 2. Scrape (fall back to mock so the demo never dies).
    const raw = await scrape(url);
    const profile = raw ? trimProfile(raw) : mockProfile(publicId);

    // 3. Persist avatar (LinkedIn URLs expire).
    const avatarUrl = await storeAvatar(publicId, profile.avatar ?? "");

    // 4. Predict.
    const prediction = await generatePrediction(profile);

    // 5. Cache + return.
    const row = {
      public_identifier: publicId,
      profile,
      prediction,
      avatar_url: avatarUrl,
    };
    await admin.from("predictions").upsert(row, { onConflict: "public_identifier" });

    return json(row);
  } catch (err) {
    console.error(err);
    return json(
      { error: "The crystal ball cracked 🔮 Something went wrong — try again in a sec." },
      500
    );
  }
});
