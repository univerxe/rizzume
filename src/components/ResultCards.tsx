import { useEffect, useState } from "react";
import confetti from "canvas-confetti";
import Card from "./Card";
import type { PredictResult } from "../lib/types";

function initials(first?: string, last?: string) {
  return `${first?.[0] ?? ""}${last?.[0] ?? ""}`.toUpperCase() || "??";
}

export default function ResultCards({
  result,
  onTryAnother,
}: {
  result: PredictResult;
  onTryAnother?: () => void;
}) {
  const { profile, prediction } = result;
  const avatar = result.avatar_url || profile.avatar || "";
  const name = `${profile.firstName ?? ""} ${profile.lastName ?? ""}`.trim() || "Mystery Human";
  const current = profile.currentPosition || profile.experience?.[0];
  const [copied, setCopied] = useState(false);

  // Confetti after the last card (index 4) springs in.
  useEffect(() => {
    const t = setTimeout(() => {
      confetti({ particleCount: 160, spread: 90, origin: { y: 0.6 } });
      confetti({ particleCount: 80, angle: 60, spread: 70, origin: { x: 0 } });
      confetti({ particleCount: 80, angle: 120, spread: 70, origin: { x: 1 } });
    }, 4 * 550 + 400);
    return () => clearTimeout(t);
  }, []);

  const shareUrl = `${window.location.origin}/p/${result.public_identifier}`;

  async function copyShare() {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy this link:", shareUrl);
    }
  }

  return (
    <div className="bg-aurora min-h-screen px-5 py-12 flex justify-center">
      <div className="w-full max-w-lg flex flex-col gap-5">
        <h1 className="text-center text-3xl sm:text-4xl font-bold mb-2">
          Your LinkedIn Future 🔮
        </h1>

        {/* 0 — Profile */}
        <Card index={0} accent="blue">
          <div className="flex items-center gap-4">
            {avatar ? (
              <img
                src={avatar}
                alt={name}
                className="w-20 h-20 rounded-2xl object-cover ring-2 ring-white/20"
              />
            ) : (
              <div className="w-20 h-20 rounded-2xl grid place-items-center bg-violet-600/40 text-2xl font-bold ring-2 ring-white/20">
                {initials(profile.firstName, profile.lastName)}
              </div>
            )}
            <div className="min-w-0">
              <h2 className="text-xl font-bold truncate">{name}</h2>
              <p className="text-sm text-violet-200/80 line-clamp-2">{profile.headline}</p>
              {profile.city && (
                <p className="text-xs text-violet-300/60 mt-1">📍 {profile.city}</p>
              )}
            </div>
          </div>
        </Card>

        {/* 1 — Current experience */}
        {current && (
          <Card index={1} accent="violet">
            <p className="text-xs uppercase tracking-wider text-violet-300/60 mb-1">
              Right now
            </p>
            <h3 className="text-lg font-semibold">{current.title}</h3>
            <p className="text-violet-200/80">{current.companyName}</p>
            {current.dates && (
              <p className="text-xs text-violet-300/50 mt-1">{current.dates}</p>
            )}
          </Card>
        )}

        {/* 2 — Next career */}
        <Card index={2} accent="pink">
          <p className="text-xs uppercase tracking-wider text-pink-300/70 mb-1">
            Predicted next move
          </p>
          <h3 className="text-xl font-bold">{prediction.next_career.title}</h3>
          <p className="text-violet-200/80">
            {prediction.next_career.company} · {prediction.next_career.year}
          </p>
          <p className="mt-3 text-sm text-violet-100/90 italic">
            “{prediction.next_career.reason}”
          </p>
        </Card>

        {/* 3 — Cringe post */}
        <Card index={3} accent="blue">
          <p className="text-xs uppercase tracking-wider text-blue-300/70 mb-2">
            Your next LinkedIn post
          </p>
          <div className="rounded-xl bg-white/[0.04] p-4 whitespace-pre-line text-[15px] leading-relaxed text-violet-50/95">
            {prediction.next_post}
          </div>
        </Card>

        {/* 4 — 2035 you */}
        <Card index={4} accent="amber">
          <p className="text-xs uppercase tracking-wider text-amber-300/70 mb-1">
            2035 you
          </p>
          <h3 className="text-xl font-bold">{prediction.future_2035.title}</h3>
          <p className="mt-2 text-violet-100/90">{prediction.future_2035.description}</p>
          <p className="mt-4 text-sm text-amber-200/90 border-t border-white/10 pt-3">
            🔥 {prediction.roast_line}
          </p>
        </Card>

        {/* Actions */}
        <div className="flex gap-3 mt-2">
          {onTryAnother && (
            <button
              onClick={onTryAnother}
              className="flex-1 rounded-2xl bg-white/10 hover:bg-white/20 transition py-3 font-semibold"
            >
              Try another
            </button>
          )}
          <button
            onClick={copyShare}
            className="flex-1 rounded-2xl bg-violet-600 hover:bg-violet-500 transition py-3 font-semibold"
          >
            {copied ? "Copied! ✅" : "Copy share link"}
          </button>
        </div>
      </div>
    </div>
  );
}
