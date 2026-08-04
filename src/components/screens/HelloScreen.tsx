import { motion } from "motion/react";
import { CuteButton } from "@/components/cute/CuteButton";
import { Character, Screen } from "@/components/cute/Screen";
import bubuHeart from "@/assets/bubu-heart.png";

export function HelloScreen({ onNext }: { onNext: () => void }) {
  return (
    <Screen>
      <motion.div
        className="relative"
        animate={{ scale: [1, 1.03, 1] }}
        transition={{ duration: 4, repeat: Infinity }}
      >
        <motion.div
          className="absolute inset-0 -z-10 rounded-full bg-secondary/60 blur-2xl"
          animate={{ scale: [0.9, 1.15, 0.9] }}
          transition={{ duration: 3.4, repeat: Infinity }}
        />
        <Character src={bubuHeart} alt="Bubu the bear peeking from behind a heart" className="w-60 md:w-72" />
      </motion.div>

      <motion.h1
        className="font-display text-5xl font-extrabold text-romance md:text-6xl"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.25, type: "spring", stiffness: 140 }}
      >
        Hi!! 💕
      </motion.h1>

      <motion.p
        className="max-w-sm text-balance text-lg text-muted-foreground"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        Someone has something important to ask you...
      </motion.p>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }}>
        <CuteButton onClick={onNext} glow>
          Let&apos;s see 👀
        </CuteButton>
      </motion.div>
    </Screen>
  );
}