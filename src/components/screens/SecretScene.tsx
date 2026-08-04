import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { Mail } from "lucide-react";
import { startPiano, stopPiano } from "@/lib/sfx";
import bubuHeart from "@/assets/bubu-heart.png";
import duduWave from "@/assets/dudu-wave.png";
import finalScene from "@/assets/final-scene.png";

const LETTER = `P.S.

Thank you for saying yes.

I genuinely can't wait to spend the day with you.

Let's make this a memory we'll both smile about. ❤️`;

type Stage = "dim" | "walk" | "letter" | "scene";

export function SecretScene() {
  const [stage, setStage] = useState<Stage>("dim");
  const [typed, setTyped] = useState(0);

  useEffect(() => {
    startPiano();
    const timers = [
      setTimeout(() => setStage("walk"), 1200),
      setTimeout(() => setStage("letter"), 4600),
      setTimeout(() => setStage("scene"), 18000),
    ];
    return () => {
      timers.forEach(clearTimeout);
      stopPiano();
    };
  }, []);

  useEffect(() => {
    if (stage !== "letter") return;
    const id = setInterval(() => {
      setTyped((t) => {
        if (t >= LETTER.length) {
          clearInterval(id);
          return t;
        }
        return t + 1;
      });
    }, 45);
    return () => clearInterval(id);
  }, [stage]);

  return (
    <motion.section
      className="relative z-40 flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-5 text-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <motion.div
        className="pointer-events-none fixed inset-0 -z-10 bg-[oklch(0.32_0.09_350)]"
        initial={{ opacity: 0 }}
        animate={{ opacity: stage === "scene" ? 0.25 : 0.42 }}
        transition={{ duration: 2.4 }}
      />

      <AnimatePresence mode="wait">
        {stage === "dim" && (
          <motion.p
            key="dim"
            className="font-hand text-3xl text-primary-foreground"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 1] }}
            exit={{ opacity: 0 }}
          >
            one more thing...
          </motion.p>
        )}

        {stage === "walk" && (
          <motion.div key="walk" className="relative flex w-full items-end justify-center gap-6" exit={{ opacity: 0 }}>
            <motion.img
              src={bubuHeart}
              alt="Bubu carrying an envelope"
              width={768}
              height={768}
              className="w-36 md:w-44"
              initial={{ x: "-70vw" }}
              animate={{ x: 0, y: [0, -8, 0] }}
              transition={{ x: { duration: 2.4, ease: "easeInOut" }, y: { duration: 0.6, repeat: 4 } }}
            />
            <motion.div
              className="glass-card mb-10 grid h-14 w-16 place-items-center rounded-xl text-primary"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1, y: [0, -14, 0] }}
              transition={{ delay: 2.2, duration: 1.2 }}
            >
              <Mail className="h-7 w-7" />
            </motion.div>
            <motion.img
              src={duduWave}
              alt="Dudu receiving the envelope"
              width={768}
              height={768}
              className="w-36 md:w-44"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1, rotate: [0, -4, 4, 0] }}
              transition={{ duration: 1.6, delay: 0.4 }}
            />
          </motion.div>
        )}

        {stage === "letter" && (
          <motion.div
            key="letter"
            className="relative w-full max-w-lg"
            initial={{ rotateX: 90, opacity: 0, y: 40 }}
            animate={{ rotateX: 0, opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="glass-card rounded-4xl bg-cream/90 p-8 text-left">
              <p className="whitespace-pre-line font-hand text-2xl leading-relaxed text-foreground md:text-3xl">
                {LETTER.slice(0, typed)}
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 0.9, repeat: Infinity }}
                  className="text-primary"
                >
                  |
                </motion.span>
              </p>
            </div>
            {Array.from({ length: 10 }, (_, i) => (
              <motion.span
                key={i}
                className="pointer-events-none absolute text-xl"
                style={{ left: `${5 + i * 9}%`, bottom: -10 }}
                animate={{ y: [-10, -140], opacity: [0, 1, 0], x: [0, i % 2 ? 20 : -20] }}
                transition={{ duration: 4.5, repeat: Infinity, delay: i * 0.5 }}
              >
                💗
              </motion.span>
            ))}
          </motion.div>
        )}

        {stage === "scene" && (
          <motion.div
            key="scene"
            className="w-full max-w-2xl"
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2.2 }}
          >
            <img
              src={finalScene}
              alt="Bubu and Dudu sharing noodles under cherry blossoms"
              width={1280}
              height={768}
              loading="lazy"
              className="w-full rounded-4xl shadow-cute"
            />
            <p className="mt-5 font-hand text-3xl text-primary-foreground">see you soon, my favourite person 🌸</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}