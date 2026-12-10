import { motion } from "framer-motion";
import type { ReactNode } from "react";

export default function Card({
  index,
  accent = "violet",
  children,
}: {
  index: number;
  accent?: "violet" | "blue" | "pink" | "amber";
  children: ReactNode;
}) {
  const ring = {
    violet: "from-violet-500/20 ring-violet-400/30",
    blue: "from-blue-500/20 ring-blue-400/30",
    pink: "from-pink-500/20 ring-pink-400/30",
    amber: "from-amber-500/20 ring-amber-400/30",
  }[accent];

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        type: "spring",
        stiffness: 260,
        damping: 22,
        delay: index * 0.55,
      }}
      className={`w-full rounded-3xl bg-gradient-to-b ${ring} to-white/[0.02] ring-1 backdrop-blur-sm p-6 sm:p-7 shadow-xl`}
    >
      {children}
    </motion.div>
  );
}
