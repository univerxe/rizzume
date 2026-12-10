import { useEffect, useState } from "react";

const STATUS_LINES = [
  "Analyzing your 'passionate about synergy'...",
  "Consulting Elon...",
  "Calculating hustle coefficient...",
  "Counting your endorsements...",
  "Decoding 'I'm humbled to announce'...",
  "Measuring buzzword density...",
  "Asking your 500+ connections...",
  "Reticulating career splines...",
  "Cross-referencing LinkedIn Lunatics...",
  "Unlocking your next role... ??",
];

const EMOJIS = ["🔮", "💼", "📈", "🚀", "🙏", "✨", "🧠", "💡", "🤝", "🏆", "📊", "🔥"];

export default function Loading() {
  const [line, setLine] = useState(0);
  const [emojis] = useState(() =>
    Array.from({ length: 16 }, (_, i) => ({
      id: i,
      emoji: EMOJIS[i % EMOJIS.length],
      left: Math.round((i * 61) % 100),
      delay: (i % 8) * 0.7,
      duration: 5 + (i % 5),
      size: 22 + ((i * 7) % 26),
    }))
  );

  useEffect(() => {
    const t = setInterval(() => setLine((l) => (l + 1) % STATUS_LINES.length), 1700);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="bg-bg min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden relative">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_40%,rgba(124,107,255,0.18),transparent_70%)]" />
      {emojis.map((e) => (
        <span
          key={e.id}
          className="animate-floatup pointer-events-none fixed bottom-[-60px] select-none"
          style={{
            left: `${e.left}%`,
            animationDelay: `${e.delay}s`,
            animationDuration: `${e.duration}s`,
            fontSize: `${e.size}px`,
          }}
        >
          {e.emoji}
        </span>
      ))}

      <div className="animate-shake text-[6rem] sm:text-[7rem] drop-shadow-[0_0_50px_rgba(124,107,255,0.6)]">
        🔮
      </div>
      <h2 className="relative font-display mt-6 text-2xl sm:text-3xl font-bold text-center text-ink">
        Reading your aura...
      </h2>
      <p key={line} className="relative mt-4 h-6 text-center text-[#9fb6ff] text-base sm:text-lg">
        {STATUS_LINES[line]}
      </p>
      <p className="relative mt-10 text-xs text-ink3">This can take 10–40 seconds. The future is slow.</p>
    </div>
  );
}
