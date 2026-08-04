import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import duduWave from "@/assets/dudu-wave.png";
import bubuHeart from "@/assets/bubu-heart.png";

type Surprise = "dudu" | "bubu" | "hearts" | "swirl";
const ORDER: Surprise[] = ["dudu", "hearts", "bubu", "swirl"];

/** Every 15-20s one of Bubu & Dudu's little cameos happens in a page corner. */
export function CornerStickers() {
  const [active, setActive] = useState<Surprise | null>(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    const schedule = () => {
      timeout = setTimeout(
        () => {
          setStep((s) => s + 1);
          setActive(ORDER[step % ORDER.length] ?? "dudu");
          setTimeout(() => setActive(null), 4200);
        },
        15000 + Math.random() * 5000,
      );
    };
    schedule();
    return () => clearTimeout(timeout);
  }, [step]);

  return (
    <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
      <AnimatePresence>
        {active === "dudu" && (
          <motion.img
            key="dudu"
            src={duduWave}
            alt=""
            width={768}
            height={768}
            loading="lazy"
            className="absolute bottom-0 right-2 h-32 w-32 drop-shadow-xl md:h-44 md:w-44"
            initial={{ y: 160, rotate: -8 }}
            animate={{ y: [160, 10, 20, 10, 160], rotate: [-8, 4, -6, 4, -8] }}
            exit={{ y: 180 }}
            transition={{ duration: 4.2, ease: "easeInOut" }}
          />
        )}
        {active === "bubu" && (
          <motion.img
            key="bubu"
            src={bubuHeart}
            alt=""
            width={768}
            height={768}
            loading="lazy"
            className="absolute bottom-0 left-2 h-32 w-32 drop-shadow-xl md:h-44 md:w-44"
            initial={{ y: 170, rotate: 10 }}
            animate={{ y: [170, 24, 34, 24, 170] }}
            exit={{ y: 190 }}
            transition={{ duration: 4.2, ease: "easeInOut" }}
          />
        )}
        {active === "hearts" && (
          <motion.div key="hearts" className="absolute inset-0" exit={{ opacity: 0 }}>
            {Array.from({ length: 14 }, (_, i) => (
              <motion.span
                key={i}
                className="absolute text-2xl"
                style={{ left: `${5 + Math.random() * 90}%`, top: `${20 + Math.random() * 65}%` }}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: [0, 1.2, 0], opacity: [0, 1, 0] }}
                transition={{ duration: 1.8, delay: i * 0.08 }}
              >
                💗
              </motion.span>
            ))}
          </motion.div>
        )}
        {active === "swirl" && (
          <motion.div key="swirl" className="absolute inset-0" exit={{ opacity: 0 }}>
            {Array.from({ length: 18 }, (_, i) => (
              <motion.span
                key={i}
                className="absolute left-1/2 top-1/2 text-xl"
                initial={{ x: 0, y: 0, opacity: 0 }}
                animate={{
                  x: Math.cos((i / 18) * Math.PI * 2) * 240,
                  y: Math.sin((i / 18) * Math.PI * 2) * 240,
                  rotate: 360,
                  opacity: [0, 1, 0],
                }}
                transition={{ duration: 2.6, delay: i * 0.05, ease: "easeOut" }}
              >
                🌸
              </motion.span>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}