import { motion } from "framer-motion";
import type { ReactNode } from "react";

/** Staggered spring reveal used across result sections. */
export function Reveal({
  index,
  children,
  className = "",
}: {
  index: number;
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 240, damping: 24, delay: index * 0.45 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** A LinkedIn-style surface card. */
export function Section({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-xl bg-surface border border-line overflow-hidden ${className}`}
    >
      {children}
    </div>
  );
}

const TILE_COLORS = [
  "bg-[#0a66c2]",
  "bg-[#1a8f6a]",
  "bg-[#b24020]",
  "bg-[#6b4ea8]",
  "bg-[#8a6d1f]",
  "bg-[#2b6cb0]",
];

/** Company logo placeholder: a rounded tile with the company's initial. */
export function LogoTile({ name }: { name?: string }) {
  const label = (name || "·").trim();
  const initial = label[0]?.toUpperCase() ?? "·";
  const color = TILE_COLORS[(label.charCodeAt(0) || 0) % TILE_COLORS.length];
  return (
    <div
      className={`shrink-0 w-12 h-12 rounded-lg grid place-items-center text-white font-bold text-xl ${color}`}
    >
      {initial}
    </div>
  );
}
