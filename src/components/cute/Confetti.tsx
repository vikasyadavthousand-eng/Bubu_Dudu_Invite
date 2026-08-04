import { motion } from "motion/react";
import { useMemo } from "react";

const EMOJI = ["❤️", "✨", "🎉", "💕", "🌸", "💖", "🎊"];

export function Confetti({ pieces = 60 }: { pieces?: number }) {
  const bits = useMemo(
    () =>
      Array.from({ length: pieces }, (_, i) => ({
        id: i,
        emoji: EMOJI[i % EMOJI.length] ?? "❤️",
        x: (Math.random() - 0.5) * 900,
        y: (Math.random() - 0.5) * 900,
        rotate: Math.random() * 720 - 360,
        size: 14 + Math.random() * 26,
        delay: Math.random() * 0.4,
        duration: 1.4 + Math.random() * 1.4,
      })),
    [pieces],
  );

  return (
    <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden">
      {bits.map((b) => (
        <motion.span
          key={b.id}
          className="absolute left-1/2 top-1/2"
          style={{ fontSize: b.size }}
          initial={{ x: 0, y: 0, opacity: 1, scale: 0.4, rotate: 0 }}
          animate={{ x: b.x, y: b.y, opacity: 0, scale: 1.2, rotate: b.rotate }}
          transition={{ duration: b.duration, delay: b.delay, ease: "easeOut" }}
        >
          {b.emoji}
        </motion.span>
      ))}
    </div>
  );
}