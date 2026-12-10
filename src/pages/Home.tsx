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
  if (phase === "result" && result) return <ResultCards result={result} onTryAnother={reset} />;

  return (
    <div className="min-h-screen bg-bg relative overflow-hidden">
      {/* ambient glow */}
      <div className="pointer-events-none absolute -top-40 -left-40 w-[36rem] h-[36rem] rounded-full bg-[#2a3a6b] opacity-30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 w-[36rem] h-[36rem] rounded-full bg-[#5b2a6b] opacity-25 blur-3xl" />

      {/* giant floating crystal ball */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute bottom-[-10rem] left-1/2 -translate-x-1/2 lg:left-[62%]">
          <div className="crystal-aura absolute inset-0 m-auto w-[30rem] h-[30rem] rounded-full bg-[radial-gradient(circle,rgba(124,107,255,0.45),transparent_65%)]" />
          <div className="crystal-bg relative text-[26rem] sm:text-[32rem] leading-none select-none opacity-[0.16]">
            🔮
          </div>
        </div>
      </div>

      <nav className="relative max-w-6xl mx-auto px-6 h-20 flex items-center gap-2.5 font-hero font-bold">
        <span className="bg-[#0a66c2] text-white rounded-lg w-9 h-9 grid place-items-center text-lg font-extrabold lowercase">in</span>
        <span className="text-ink text-xl">Future</span>
      </nav>

      <main className="relative max-w-6xl mx-auto px-6 pt-10 pb-24 grid lg:grid-cols-2 gap-14 items-center">
        {/* Left — the pitch */}
        <div>
          <span className="inline-block text-sm font-bold tracking-[0.2em] text-[#39e0ff] bg-[#39e0ff]/10 rounded-full px-4 py-1.5">
            🔮 CAREER ORACLE
          </span>
          <h1 className="font-hero text-6xl sm:text-7xl lg:text-8xl font-extrabold mt-6 text-ink">
            See your
            <br />
            <span className="bg-gradient-to-r from-[#7c6bff] via-[#5b8cff] to-[#39e0ff] bg-clip-text text-transparent">
              LinkedIn future
            </span>
          </h1>
          <p className="text-xl sm:text-2xl text-ink2 mt-7 max-w-xl leading-relaxed">
            Paste a LinkedIn profile. Our 7-billion-parameter Hustle-Transformer™ runs
            gradient descent on your buzzwords, back-propagates them through a crystal ball,
            and over-engineers the absurd job you're destined for.
            <br />
            <span className="text-ink font-semibold">Your next role is</span>{" "}
            <b className="font-hero text-[#39e0ff] text-2xl sm:text-3xl align-middle">??</b>
          </p>

          <form onSubmit={onSubmit} className="mt-9 max-w-xl">
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="url"
                required
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="linkedin.com/in/your-name"
                className="flex-1 rounded-full bg-surface border border-line focus:border-liblue outline-none px-6 py-4 text-lg text-ink placeholder:text-ink3"
              />
              <button
                type="submit"
                className="rounded-full bg-[#0a66c2] hover:bg-[#1877d1] active:scale-[0.98] transition px-7 py-4 text-lg font-bold text-white whitespace-nowrap"
              >
                Predict my future →
              </button>
            </div>
            {phase === "error" && <p className="mt-3 text-base text-[#ff6ad5]">{errorMsg}</p>}
          </form>
        </div>

        {/* Right — the reference image, framed and teased (oversized, bleeds right) */}
        <div className="relative lg:scale-[1.28] lg:translate-x-12 lg:origin-left">
          <div className="hover3d rounded-2xl border border-line bg-surface shadow-2xl shadow-black/50 overflow-hidden">
            <div className="h-11 bg-surface2 flex items-center gap-2 px-5 border-b border-line">
              <span className="w-3 h-3 rounded-full bg-[#ff5f56]" />
              <span className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
              <span className="w-3 h-3 rounded-full bg-[#27c93f]" />
              <span className="ml-3 text-sm text-ink3">linkedin.com/in/you</span>
            </div>
            <img src="/linkedin-experience.png" alt="LinkedIn experience preview" className="w-full block" />
          </div>
          {/* the "?? next role" teaser sticker (sits just below the frame, juts left) */}
          <div className="mystery-glow relative -top-1 -left-6 sm:-left-10 rotate-3 rounded-2xl bg-[#171b2b] px-5 py-4 shadow-2xl">
            <div className="flex items-center gap-4">
              <span className="w-14 h-14 rounded-xl grid place-items-center text-3xl font-black text-white bg-gradient-to-br from-[#7c6bff] to-[#39e0ff] q-float">
                ??
              </span>
              <div className="leading-tight">
                <p className="font-bold text-ink text-lg">Your next role</p>
                <p className="text-sm text-[#39e0ff]">✦ unlocking…</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
