import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { loadPrediction } from "../lib/supabase";
import ResultCards from "../components/ResultCards";
import type { PredictResult } from "../lib/types";

export default function Shared() {
  const { public_identifier } = useParams();
  const navigate = useNavigate();
  const [result, setResult] = useState<PredictResult | null>(null);
  const [state, setState] = useState<"loading" | "ready" | "missing">("loading");

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const r = public_identifier ? await loadPrediction(public_identifier) : null;
        if (!active) return;
        if (r) {
          setResult(r);
          setState("ready");
        } else {
          setState("missing");
        }
      } catch {
        if (active) setState("missing");
      }
    })();
    return () => {
      active = false;
    };
  }, [public_identifier]);

  if (state === "loading")
    return (
      <div className="bg-bg min-h-screen grid place-items-center">
        <div className="animate-shake text-7xl">🔮</div>
      </div>
    );

  if (state === "missing" || !result)
    return (
      <div className="bg-bg min-h-screen flex flex-col items-center justify-center text-center px-6 gap-5">
        <div className="text-6xl">🫥</div>
        <h1 className="font-display text-3xl font-bold text-ink">This future hasn't been written yet.</h1>
        <button
          onClick={() => navigate("/")}
          className="rounded-full bg-[#0a66c2] hover:bg-[#1877d1] text-white px-6 py-3 font-semibold"
        >
          Predict a future →
        </button>
      </div>
    );

  return <ResultCards result={result} onTryAnother={() => navigate("/")} />;
}
