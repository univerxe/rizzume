import { useEffect, useState } from "react";
import confetti from "canvas-confetti";
import { Reveal, Section, LogoTile } from "./ui";
import type { Experience, PredictResult } from "../lib/types";

function initials(first?: string, last?: string) {
  return `${first?.[0] ?? ""}${last?.[0] ?? ""}`.toUpperCase() || "in";
}

/** One authentic LinkedIn experience row. */
function ExperienceRow({ exp, divider }: { exp: Experience; divider: boolean }) {
  const present = /present/i.test(exp.dates ?? "");
  return (
    <div className={`flex gap-4 px-5 py-4 ${divider ? "border-t border-line" : ""}`}>
      <LogoTile name={exp.companyName} />
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <h4 className="font-semibold text-ink leading-tight">
            {exp.title || "—"}
          </h4>
          {present && (
            <span className="shrink-0 text-xs font-medium text-ink2 bg-surface2 rounded px-2 py-0.5">
              Present
            </span>
          )}
        </div>
        <p className="text-sm text-ink2">{exp.companyName}</p>
        {exp.dates && <p className="text-[13px] text-ink3 mt-0.5">{exp.dates}</p>}
        {exp.description && (
          <p className="text-[13px] text-ink2/90 mt-2 line-clamp-2">{exp.description}</p>
        )}
      </div>
    </div>
  );
}

/** The clickbait: the predicted next role, pinned on top as a glowing mystery. */
function PredictionRow({
  title,
  company,
  year,
  reason,
}: {
  title: string;
  company: string;
  year: string | number;
  reason: string;
}) {
  return (
    <div className="mystery-glow rounded-lg m-3 bg-[#171b2b]">
      <div className="flex gap-4 px-4 py-4">
        <div className="shrink-0 w-12 h-12 rounded-lg grid place-items-center text-2xl font-black text-white bg-gradient-to-br from-[#7c6bff] via-[#5b8cff] to-[#39e0ff] q-float">
          ??
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <h4 className="font-bold text-lg leading-tight shimmer">{title}</h4>
            <span className="shrink-0 text-[11px] font-bold tracking-wide text-[#39e0ff] bg-[#39e0ff]/10 rounded px-2 py-0.5">
              ✦ FUTURE
            </span>
          </div>
          <p className="text-sm text-ink">{company}</p>
          <p className="text-[13px] text-ink3 mt-0.5">
            {Number(year) > new Date().getFullYear() ? `${year} · Predicted` : "Predicted"}
          </p>
          <p className="text-[13px] text-ink2 italic mt-2">“{reason}”</p>
        </div>
      </div>
    </div>
  );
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
  const [copied, setCopied] = useState(false);

  // Build the experience list: real roles, newest first (as scraped).
  const realExp: Experience[] = (profile.experience ?? []).filter(
    (e) => e?.title || e?.companyName
  );
  if (realExp.length === 0 && profile.currentPosition) realExp.push(profile.currentPosition);

  useEffect(() => {
    const t = setTimeout(() => {
      confetti({ particleCount: 150, spread: 95, origin: { y: 0.55 }, colors: ["#7c6bff", "#39e0ff", "#ff6ad5", "#ffffff"] });
      confetti({ particleCount: 60, angle: 60, spread: 70, origin: { x: 0 } });
      confetti({ particleCount: 60, angle: 120, spread: 70, origin: { x: 1 } });
    }, 1700);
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
    <div className="min-h-screen bg-bg">
      {/* top bar */}
      <header className="sticky top-0 z-20 bg-bg/90 backdrop-blur border-b border-line">
        <div className="max-w-xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2 font-display font-bold">
            <span className="bg-[#0a66c2] text-white rounded w-7 h-7 grid place-items-center text-base font-extrabold lowercase">in</span>
            <span className="text-ink">Future</span>
          </div>
          {onTryAnother && (
            <button onClick={onTryAnother} className="text-sm font-semibold text-ink2 hover:text-ink">
              ← Try another
            </button>
          )}
        </div>
      </header>

      <main className="max-w-xl mx-auto px-4 py-6 flex flex-col gap-4">
        {/* Profile header */}
        <Reveal index={0}>
          <Section>
            <div className="h-20 bg-gradient-to-r from-[#1f2a44] via-[#223a52] to-[#2a2140]" />
            <div className="px-5 pb-5 -mt-10">
              {avatar ? (
                <img
                  src={avatar}
                  alt={name}
                  className="w-24 h-24 rounded-full object-cover ring-4 ring-surface bg-surface2"
                />
              ) : (
                <div className="w-24 h-24 rounded-full grid place-items-center text-3xl font-bold ring-4 ring-surface bg-[#0a66c2]">
                  {initials(profile.firstName, profile.lastName)}
                </div>
              )}
              <h1 className="font-display text-2xl font-bold mt-3 text-ink">{name}</h1>
              <p className="text-ink2 leading-snug">{profile.headline}</p>
              <p className="text-[13px] text-ink3 mt-1">
                {profile.city}
                {profile.connectionsCount ? ` · ${profile.connectionsCount}+ connections` : ""}
              </p>
            </div>
          </Section>
        </Reveal>

        {/* Experience — prediction pinned on top */}
        <Reveal index={1}>
          <Section>
            <h2 className="font-display text-lg font-bold text-ink px-5 pt-4">Experience</h2>
            <PredictionRow
              title={prediction.next_career.title}
              company={prediction.next_career.company}
              year={prediction.next_career.year}
              reason={prediction.next_career.reason}
            />
            {realExp.map((exp, i) => (
              <ExperienceRow key={i} exp={exp} divider={i > 0} />
            ))}
          </Section>
        </Reveal>

        {/* Next post — as a LinkedIn activity card */}
        <Reveal index={2}>
          <Section>
            <div className="px-5 pt-4">
              <h2 className="font-display text-lg font-bold text-ink">Your next AI-slop post 🤖</h2>
              <p className="text-[13px] text-ink3">what you'll inflict on your network next</p>
            </div>
            <div className="px-5 pt-3 flex items-center gap-3">
              {avatar ? (
                <img src={avatar} alt="" className="w-11 h-11 rounded-full object-cover" />
              ) : (
                <div className="w-11 h-11 rounded-full grid place-items-center font-bold bg-[#0a66c2]">
                  {initials(profile.firstName, profile.lastName)}
                </div>
              )}
              <div className="leading-tight">
                <p className="font-semibold text-ink text-sm">
                  {name} <span className="text-ink3 font-normal">· You</span>
                </p>
                <p className="text-[12px] text-ink3">Just now · 🔮</p>
              </div>
            </div>
            <p className="px-5 py-3 whitespace-pre-line text-[15px] text-ink leading-relaxed">
              {prediction.next_post}
            </p>
            <div className="px-5 pb-2 flex items-center gap-2 text-[13px] text-ink3">
              <span className="flex -space-x-1">
                <span className="w-5 h-5 rounded-full grid place-items-center bg-[#0a66c2] text-[11px]">👍</span>
                <span className="w-5 h-5 rounded-full grid place-items-center bg-[#b24020] text-[11px]">❤️</span>
                <span className="w-5 h-5 rounded-full grid place-items-center bg-[#1a8f6a] text-[11px]">🎉</span>
              </span>
              You and 1,247 others · 89 comments
            </div>
            <div className="border-t border-line grid grid-cols-3 text-sm text-ink2 font-medium">
              {["👍 Like", "💬 Comment", "↪ Repost"].map((l) => (
                <div key={l} className="py-2.5 text-center hover:bg-surface2/60">{l}</div>
              ))}
            </div>
          </Section>
        </Reveal>

        {/* 2035 You */}
        <Reveal index={3}>
          <Section className="mystery-glow">
            <div className="p-5">
              <p className="text-[11px] font-bold tracking-widest text-[#39e0ff]">✦ 2035 YOU</p>
              <h3 className="font-display text-xl font-bold text-ink mt-1">
                {prediction.future_2035.title}
              </h3>
              <p className="text-ink2 mt-2 leading-relaxed">{prediction.future_2035.description}</p>
              <div className="mt-4 rounded-lg bg-[#39e0ff]/[0.06] border border-[#39e0ff]/20 px-4 py-3 text-sm text-ink">
                🔥 {prediction.roast_line}
              </div>
            </div>
          </Section>
        </Reveal>

        {/* Actions */}
        <Reveal index={4}>
          <div className="flex gap-3 pb-6">
            {onTryAnother && (
              <button
                onClick={onTryAnother}
                className="flex-1 rounded-full border border-liblue text-liblue font-semibold py-2.5 hover:bg-liblue/10 transition"
              >
                Try another
              </button>
            )}
            <button
              onClick={copyShare}
              className="flex-1 rounded-full bg-[#0a66c2] hover:bg-[#1877d1] text-white font-semibold py-2.5 transition"
            >
              {copied ? "Copied! ✅" : "Copy share link"}
            </button>
          </div>
        </Reveal>
      </main>
    </div>
  );
}
