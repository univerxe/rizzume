import { createClient } from "@supabase/supabase-js";
import type { PredictResult } from "./types";

const url = (import.meta.env.VITE_SUPABASE_URL as string) || "";
const anonKey = (import.meta.env.VITE_SUPABASE_ANON_KEY as string) || "";
const configured = Boolean(url && anonKey);

// Fallback values keep createClient from throwing before Supabase is configured,
// so the UI still renders locally. Calls will surface a clear error instead.
export const supabase = createClient(
  url || "https://placeholder.supabase.co",
  anonKey || "placeholder"
);

/** Call the `predict` edge function. */
export async function predict(profileUrl: string): Promise<PredictResult> {
  if (!configured) {
    throw new Error(
      "Supabase isn't configured yet. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY."
    );
  }
  const res = await fetch(`${url}/functions/v1/predict`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${anonKey}`,
      apikey: anonKey,
    },
    body: JSON.stringify({ url: profileUrl }),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data?.error || "The crystal ball is cloudy. Try again.");
  }
  return data as PredictResult;
}

/** Load a cached prediction directly from the table (for share links). */
export async function loadPrediction(
  publicIdentifier: string
): Promise<PredictResult | null> {
  const { data, error } = await supabase
    .from("predictions")
    .select("public_identifier, profile, prediction, avatar_url")
    .eq("public_identifier", publicIdentifier)
    .maybeSingle();
  if (error) throw new Error(error.message);
  return (data as PredictResult) ?? null;
}
