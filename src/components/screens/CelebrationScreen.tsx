import { motion } from "motion/react";
import { useEffect } from "react";
import { Confetti } from "@/components/cute/Confetti";
import { Screen } from "@/components/cute/Screen";
import { cheer } from "@/lib/sfx";
import hug from "@/assets/bubu-dudu-hug.png";

export function CelebrationScreen({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    cheer();
    const t = setTimeout(onDone, 2600);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <Screen>
      <Confetti pieces={70} />
      <motion.div
        className="flex flex-col items-center gap-4"
        initial={{ scale: 0.7 }}
        animate={{ scale: [0.7, 1.12, 1] }}
        transition={{ duration: 1.1, ease: "easeOut" }}
      >
        <motion.img
          src={hug}
          alt="Bubu and Dudu hugging"
          width={768}
          height={768}
          className="w-64 drop-shadow-[0_20px_40px_rgba(255,93,143,0.35)] md:w-80"
          animate={{ rotate: [-3, 3, -3], y: [0, -10, 0] }}
          transition={{ duration: 1.6, repeat: Infinity }}
        />
        <motion.h1
          className="font-display text-4xl font-extrabold text-romance md:text-6xl"
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 0.9, repeat: Infinity }}
        >
          YAYYYYYYY!! 💕
        </motion.h1>
      </motion.div>
    </Screen>
  );
}