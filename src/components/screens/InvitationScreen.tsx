import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { CuteButton } from "@/components/cute/CuteButton";
import { Character, Screen } from "@/components/cute/Screen";
import { boop } from "@/lib/sfx";
import bubuFlowers from "@/assets/bubu-flowers.png";
import bubuSad from "@/assets/bubu-sad.png";

const NO_LABELS = [
  "🙈 No",
  "Are you sure? 🥺",
  "Think again 😭",
  "But... there will be momos 🥟",
  "I'll buy dessert 🍰",
  "Dudu says please 🐼",
  "Bubu is crying 😭",
  "You're breaking my heart 💔",
  "really?",
];

export function InvitationScreen({ onYes }: { onYes: () => void }) {
  const noRef = useRef<HTMLButtonElement>(null);
  const [dodge, setDodge] = useState({ x: 0, y: 0, rotate: 0 });
  const [tries, setTries] = useState(0);
  const [swapped, setSwapped] = useState(false);
  const [refusal, setRefusal] = useState(false);

  const scale = Math.max(0.42, 1 - tries * 0.075);
  const label = NO_LABELS[Math.min(tries, NO_LABELS.length - 1)] ?? "really?";

  const runAway = useCallback(() => {
    const maxX = Math.min(150, window.innerWidth / 3);
    setDodge({
      x: (Math.random() - 0.5) * 2 * maxX,
      y: (Math.random() - 0.5) * 260,
      rotate: (Math.random() - 0.5) * 90,
    });
    setTries((t) => Math.min(t + 1, NO_LABELS.length - 1));
    if (Math.random() > 0.6) setSwapped((s) => !s);
    boop();
  }, []);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const el = noRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dist = Math.hypot(e.clientX - cx, e.clientY - cy);
      if (dist < 110) runAway();
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [runAway]);

  return (
    <Screen>
      <Character src={bubuFlowers} alt="Bubu nervously holding flowers" className="w-52 md:w-64" />

      <motion.h1
        className="max-w-xl text-balance font-display text-3xl font-extrabold leading-snug text-romance md:text-4xl"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        Would you like to go for a lunch date with me at Majnu Ka Tila? 🌸🍜
      </motion.h1>

      <div
        className={`relative flex w-full flex-col items-center justify-center gap-5 pt-4 sm:flex-row ${
          swapped ? "sm:flex-row-reverse" : ""
        }`}
      >
        <CuteButton glow className="w-full max-w-xs text-xl" onClick={onYes}>
          ❤️ YES!!
        </CuteButton>

        <motion.button
          ref={noRef}
          type="button"
          onClick={() => setRefusal(true)}
          onPointerEnter={runAway}
          animate={{ x: dodge.x, y: dodge.y, rotate: dodge.rotate, scale }}
          transition={{ type: "spring", stiffness: 320, damping: 16 }}
          className="glass-card z-20 rounded-full px-6 py-3 font-display text-base font-bold text-secondary-foreground"
        >
          {label}
        </motion.button>
      </div>

      <motion.p
        className="pt-2 text-sm text-muted-foreground"
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        (the NO button is a little shy)
      </motion.p>

      <AnimatePresence>
        {refusal && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 px-5 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="glass-card w-full max-w-md rounded-4xl p-8"
              initial={{ scale: 0.85, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 150, damping: 16 }}
            >
              <Character src={bubuSad} alt="Sad Bubu" className="mx-auto w-40" />
              <p className="mt-4 text-balance font-display text-xl font-bold text-foreground">
                I&apos;ll respect your choice... but are you really saying no to momos? 🥺
              </p>
              <div className="mt-7 flex flex-col gap-3">
                <CuteButton
                  glow
                  onClick={() => {
                    setRefusal(false);
                    setDodge({ x: 0, y: 0, rotate: 0 });
                    setTries(0);
                  }}
                >
                  🍜 Reconsider
                </CuteButton>
                <CuteButton variant="soft" onClick={onYes}>
                  ❤️ Okay, ask me again
                </CuteButton>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Screen>
  );
}