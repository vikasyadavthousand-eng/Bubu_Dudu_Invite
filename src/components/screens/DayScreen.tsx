import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Calendar } from "lucide-react";
import { Character, Screen } from "@/components/cute/Screen";
import { pop } from "@/lib/sfx";
import bubuHeart from "@/assets/bubu-heart.png";

const DAYS = ["Saturday", "Sunday"] as const;

export function DayScreen({ onPick }: { onPick: (day: string) => void }) {
  const [picked, setPicked] = useState<string | null>(null);

  const choose = (day: string) => {
    if (picked) return;
    setPicked(day);
    pop();
    setTimeout(() => onPick(day), 1300);
  };

  return (
    <Screen>
      <div className="flex items-end gap-3">
        <Character src={bubuHeart} alt="Bubu pointing at a calendar" className="w-32 md:w-40" />
        <motion.div
          className="glass-card mb-4 grid h-20 w-20 place-items-center rounded-3xl text-primary"
          animate={{ rotate: [-5, 5, -5] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <Calendar className="h-9 w-9" />
        </motion.div>
      </div>

      <h1 className="max-w-md text-balance font-display text-3xl font-extrabold text-romance">
        When should we create our Majnu Ka Tila memory? 💕
      </h1>

      <div className="mt-2 grid w-full gap-4 sm:grid-cols-2">
        {DAYS.map((day, i) => {
          const active = picked === day;
          return (
            <motion.button
              key={day}
              type="button"
              onClick={() => choose(day)}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0, scale: active ? 1.06 : 1 }}
              transition={{ delay: 0.15 * i, type: "spring", stiffness: 160, damping: 15 }}
              whileHover={{ y: -8, scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className={`glass-card relative overflow-hidden rounded-4xl px-6 py-10 font-display text-2xl font-bold ${
                active ? "shadow-glow ring-4 ring-primary/50" : ""
              }`}
            >
              <span className="block text-4xl">🌸</span>
              <span className="mt-2 block text-secondary-foreground">{day}</span>
              <AnimatePresence>
                {active && (
                  <motion.img
                    src={bubuHeart}
                    alt=""
                    width={768}
                    height={768}
                    className="pointer-events-none absolute -right-2 bottom-0 w-20"
                    initial={{ y: 90 }}
                    animate={{ y: [90, 0, 14, 0] }}
                    transition={{ duration: 1.1 }}
                  />
                )}
              </AnimatePresence>
            </motion.button>
          );
        })}
      </div>
    </Screen>
  );
}