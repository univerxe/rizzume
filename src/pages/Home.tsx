import { useState } from "react";
import { predict } from "../lib/supabase";
import Loading from "../components/Loading";
import ResultCards from "../components/ResultCards";
import type { PredictResult } from "../lib/types";

type Phase = "landing" | "loading" | "result" | "error";

export default function Home() {
  const [url, setUrl] = useState("");
  const [phase, setPhase] = useState<Phase>("landing");
  const [result, setResult] = useState<PredictResult | null>(null);
  const [errorMsg, setErrorMsg] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!url.trim()) return;
    setPhase("loading");
    try {
      const r = await predict(url.trim());
      setResult(r);
      setPhase("result");
      window.history.replaceState(null, "", `/p/${r.public_identifier}`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong.");
      setPhase("error");
    }
  }

  function reset() {
    setResult(null);
    setUrl("");
    setPhase("landing");
    window.history.replaceState(null, "", "/");
  }

  if (phase === "loading") return <Loading />;
  if (phase === "result" && result)
    return <ResultCards result={result} onTryAnother={reset} />;

  return (
    <div className="bg-aurora min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <div className="text-6xl mb-4">🔮</div>
      <h1 className="text-5xl sm:text-7xl font-bold leading-[1.05] max-w-3xl">
        See your{" "}
        <span className="bg-gradient-to-r from-violet-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
          LinkedIn future
        </span>
      </h1>
      <p className="mt-5 text-lg text-violet-200/80 max-w-md">
        Paste a LinkedIn profile. Get an absurd, oddly accurate prediction of where
        it's all heading.
      </p>

      <form onSubmit={onSubmit} className="mt-10 w-full max-w-md flex flex-col gap-3">
        <input
          type="url"
          required
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://linkedin.com/in/your-name"
          className="w-full rounded-2xl bg-white/10 ring-1 ring-white/15 focus:ring-violet-400 outline-none px-5 py-4 text-lg placeholder:text-violet-300/40"
        />
        <button
          type="submit"
          className="w-full rounded-2xl bg-violet-600 hover:bg-violet-500 active:scale-[0.99] transition py-4 text-lg font-bold shadow-lg shadow-violet-900/40"
        >
          Predict my future →
        </button>
      </form>

      {phase === "error" && (
        <p className="mt-6 max-w-md text-pink-300/90">
          {errorMsg}
        </p>
      )}

      <p className="mt-10 text-xs text-violet-300/40">
        For fun only. Predictions are 100% made up. 🙏
      </p>
    </div>
  );
}
