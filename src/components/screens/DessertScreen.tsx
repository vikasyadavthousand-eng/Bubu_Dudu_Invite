import { motion } from "motion/react";
import { useState } from "react";
import { Character, Screen } from "@/components/cute/Screen";
import { pop } from "@/lib/sfx";
import duduDessert from "@/assets/dudu-dessert.png";

const DESSERTS = [
  { emoji: "🧋", name: "Bubble Tea" },
  { emoji: "🍰", name: "Cheesecake" },
  { emoji: "🍦", name: "Ice Cream" },
  { emoji: "✨", name: "Surprise Me" },
];

export function DessertScreen({ onPick }: { onPick: (dessert: string) => void }) {
  const [picked, setPicked] = useState<string | null>(null);

  const choose = (name: string) => {
    if (picked) return;
    setPicked(name);
    pop();
    setTimeout(() => onPick(name), 1100);
  };

  return (
    <Screen>
      <Character src={duduDessert} alt="Dudu holding dessert" className="w-44 md:w-52" />
      <h1 className="font-display text-3xl font-extrabold text-romance">Dessert is mandatory 😤</h1>

      <div className="mt-2 grid w-full grid-cols-2 gap-4">
        {DESSERTS.map((d, i) => {
          const active = picked === d.name;
          return (
            <motion.button
              key={d.name}
              type="button"
              onClick={() => choose(d.name)}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{
                opacity: 1,
                scale: active ? 1.08 : 1,
                y: active ? [0, -14, 0] : [0, -4, 0],
              }}
              transition={{
                delay: i * 0.08,
                y: { duration: active ? 0.6 : 2.6, repeat: active ? 2 : Infinity },
                default: { type: "spring", stiffness: 180, damping: 15 },
              }}
              whileHover={{ scale: 1.06, rotate: -2 }}
              whileTap={{ scale: 0.95 }}
              className={`glass-card rounded-4xl px-4 py-8 ${active ? "ring-4 ring-primary/60 shadow-glow" : ""}`}
            >
              <span className="block text-4xl">{d.emoji}</span>
              <span className="mt-2 block font-display text-base font-bold text-secondary-foreground">
                {d.name}
              </span>
            </motion.button>
          );
        })}
      </div>
    </Screen>
  );
}