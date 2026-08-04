import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import { Character, Screen } from "@/components/cute/Screen";
import { pop } from "@/lib/sfx";
import selfie from "@/assets/bubu-dudu-selfie.png";

const ITEMS = [
  "Good food",
  "Good company",
  "Take cute pictures",
  "Laugh way too much",
  "Make a lovely memory together",
];

export function ChecklistScreen({ onDone }: { onDone: () => void }) {
  const [checked, setChecked] = useState(2);

  useEffect(() => {
    if (checked >= ITEMS.length) {
      const t = setTimeout(onDone, 1400);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      pop();
      setChecked((c) => c + 1);
    }, 900);
    return () => clearTimeout(t);
  }, [checked, onDone]);

  return (
    <Screen>
      <Character src={selfie} alt="Bubu and Dudu taking a selfie" className="w-52 md:w-60" />
      <h1 className="font-display text-3xl font-extrabold text-romance">Our little date plan 🌸</h1>

      <div className="glass-card mt-2 w-full max-w-md space-y-3 rounded-4xl p-6 text-left">
        {ITEMS.map((item, i) => {
          const done = i < checked;
          return (
            <motion.div
              key={item}
              className="flex items-center gap-3"
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <motion.span
                className={`grid h-8 w-8 shrink-0 place-items-center rounded-xl border-2 ${
                  done ? "border-transparent bg-romance text-primary-foreground" : "border-border bg-white/60"
                }`}
                animate={done ? { scale: [1, 1.35, 1], rotate: [0, 8, 0] } : {}}
                transition={{ duration: 0.45 }}
              >
                {done && <Check className="h-5 w-5" strokeWidth={3.5} />}
              </motion.span>
              <span
                className={`font-display text-lg font-semibold ${
                  done ? "text-foreground" : "text-muted-foreground"
                }`}
              >
                {item}
              </span>
            </motion.div>
          );
        })}
      </div>
    </Screen>
  );
}