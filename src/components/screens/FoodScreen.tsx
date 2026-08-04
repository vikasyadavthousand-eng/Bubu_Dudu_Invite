import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { CuteButton } from "@/components/cute/CuteButton";
import { Character, Screen } from "@/components/cute/Screen";
import { pop } from "@/lib/sfx";
import bubuTable from "@/assets/bubu-table.png";

const FOODS = [
  { emoji: "🥟", name: "Tibetan Momos" },
  { emoji: "🍜", name: "Thukpa" },
  { emoji: "♨️", name: "Hotpot" },
  { emoji: "🥢", name: "Laphing" },
  { emoji: "🍗", name: "Crispy Chicken" },
  { emoji: "🥩", name: "Shapta" },
  { emoji: "🍥", name: "Ramen" },
  { emoji: "🧋", name: "Bubble Tea" },
  { emoji: "🍰", name: "Korean Desserts" },
];

export function FoodScreen({ onNext }: { onNext: (foods: string[]) => void }) {
  const [picked, setPicked] = useState<string[]>([]);

  const toggle = (name: string) => {
    pop();
    setPicked((p) => (p.includes(name) ? p.filter((f) => f !== name) : [...p, name]));
  };

  return (
    <Screen className="max-w-3xl">
      <Character src={bubuTable} alt="Bubu waiting at a table" className="w-36 md:w-44" />
      <h1 className="font-display text-3xl font-extrabold text-romance">What should we eat first? 😋</h1>
      <p className="text-sm text-muted-foreground">pick as many as you want 🤍</p>

      <div className="mt-2 grid w-full grid-cols-2 gap-3 sm:grid-cols-3">
        {FOODS.map((food, i) => {
          const active = picked.includes(food.name);
          return (
            <motion.button
              key={food.name}
              type="button"
              onClick={() => toggle(food.name)}
              initial={{ opacity: 0, y: 24, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: i * 0.06, type: "spring", stiffness: 180, damping: 16 }}
              whileHover={{ y: -8, rotate: 1.5 }}
              whileTap={{ scale: 0.95 }}
              className={`glass-card relative overflow-hidden rounded-3xl px-3 py-5 ${
                active ? "ring-4 ring-primary/60 shadow-glow" : ""
              }`}
            >
              <motion.span
                className="block text-3xl"
                animate={active ? { scale: [1, 1.3, 1], rotate: [0, 10, 0] } : {}}
                transition={{ duration: 0.5 }}
              >
                {food.emoji}
              </motion.span>
              <span className="mt-1 block font-display text-sm font-bold text-secondary-foreground">
                {food.name}
              </span>

              <AnimatePresence>
                {active && (
                  <>
                    <motion.span
                      className="pointer-events-none absolute right-2 top-1 text-xl"
                      initial={{ scale: 0, y: 8, opacity: 0 }}
                      animate={{ scale: [0, 1.5, 1], y: -6, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                    >
                      ❤️
                    </motion.span>
                    <motion.span
                      className="pointer-events-none absolute -bottom-1 left-1 text-2xl"
                      initial={{ y: 30, opacity: 0 }}
                      animate={{ y: [30, 0, 6, 0], opacity: 1 }}
                      exit={{ y: 30, opacity: 0 }}
                      transition={{ duration: 0.9 }}
                    >
                      🐻
                    </motion.span>
                  </>
                )}
              </AnimatePresence>
            </motion.button>
          );
        })}
      </div>

      <CuteButton
        glow
        className="mt-4"
        disabled={picked.length === 0}
        style={{ opacity: picked.length === 0 ? 0.55 : 1 }}
        onClick={() => onNext(picked)}
      >
        I&apos;m already hungry 🤍
      </CuteButton>
    </Screen>
  );
}