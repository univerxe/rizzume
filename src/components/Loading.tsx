import { useEffect, useState } from "react";

const STATUS_LINES = [
  "Analyzing your 'passionate about synergy'...",
  "Consulting Elon...",
  "Calculating hustle coefficient...",
  "Counting your endorsements...",
  "Decoding 'I'm humbled to announce'...",
  "Measuring buzzword density...",
  "Asking your 500+ connections...",
  "Running it by the thought-leadership committee...",
  "Reticulating your career splines...",
  "Cross-referencing with LinkedIn Lunatics...",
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
    const t = setInterval(() => setLine((l) => (l + 1) % STATUS_LINES.length), 1800);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="bg-aurora min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden relative">
      {emojis.map((e) => (
        <span
          key={e.id}
          className="animate-float pointer-events-none fixed bottom-[-60px] select-none"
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

      <div className="animate-shake text-[5.5rem] sm:text-[7rem] drop-shadow-[0_0_40px_rgba(168,85,247,0.6)]">
        🔮
      </div>

      <h2 className="mt-6 text-2xl sm:text-3xl font-bold text-center animate-glitch">
        Reading your aura...
      </h2>

      <p
        key={line}
        className="mt-4 h-6 text-center text-violet-200/90 text-base sm:text-lg transition-opacity"
      >
        {STATUS_LINES[line]}
      </p>

      <p className="mt-10 text-xs text-violet-300/50">
        This can take 10–40 seconds. The future is slow.
      </p>
    </div>
  );
}
