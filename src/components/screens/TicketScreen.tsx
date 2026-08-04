import { motion } from "motion/react";
import { Heart, MapPin, CalendarHeart, IceCreamCone, UtensilsCrossed } from "lucide-react";
import { CuteButton } from "@/components/cute/CuteButton";
import { Screen } from "@/components/cute/Screen";

type Props = {
  day: string;
  foods: string[];
  dessert: string;
  onFinish: () => void;
};

function Row({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3 text-left">
      <span className="mt-1 text-primary">{icon}</span>
      <div>
        <p className="text-[0.7rem] font-bold uppercase tracking-[0.18em] text-muted-foreground">{label}</p>
        <p className="font-display text-base font-bold text-foreground">{value}</p>
      </div>
    </div>
  );
}

export function TicketScreen({ day, foods, dessert, onFinish }: Props) {
  return (
    <Screen>
      <motion.h1
        className="font-display text-2xl font-extrabold text-romance"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        🌸 Lunch Date Confirmed 🌸
      </motion.h1>

      <motion.div
        className="glass-card relative w-full max-w-md overflow-hidden rounded-4xl p-0"
        initial={{ opacity: 0, y: 50, rotateX: 18 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ type: "spring", stiffness: 90, damping: 14 }}
        whileHover={{ rotate: -1, scale: 1.02 }}
      >
        <div className="bg-romance px-6 py-5 text-primary-foreground">
          <p className="text-xs font-bold uppercase tracking-[0.28em] opacity-90">Boarding Pass</p>
          <p className="font-display text-2xl font-extrabold">Bubu &amp; Dudu Airlines 🐻🐼</p>
        </div>

        <div className="relative">
          <div className="absolute -left-3 top-0 h-6 w-6 -translate-y-1/2 rounded-full bg-background" />
          <div className="absolute -right-3 top-0 h-6 w-6 -translate-y-1/2 rounded-full bg-background" />
          <div className="border-t-2 border-dashed border-secondary" />
        </div>

        <div className="space-y-4 px-6 py-6">
          <Row icon={<MapPin className="h-5 w-5" />} label="Location" value="Majnu Ka Tila" />
          <Row icon={<CalendarHeart className="h-5 w-5" />} label="Date" value={day} />
          <Row
            icon={<UtensilsCrossed className="h-5 w-5" />}
            label="Menu"
            value={foods.length ? foods.join(" · ") : "Everything, obviously"}
          />
          <Row icon={<IceCreamCone className="h-5 w-5" />} label="Dessert" value={dessert} />
          <Row
            icon={<Heart className="h-5 w-5" />}
            label="Status"
            value="Looking forward to seeing you ❤️"
          />
        </div>

        <motion.div
          className="border-t-2 border-dashed border-secondary px-6 py-4 text-xs font-bold uppercase tracking-[0.3em] text-muted-foreground"
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2.6, repeat: Infinity }}
        >
          Gate 💕 · Seat: next to me
        </motion.div>
      </motion.div>

      <CuteButton glow className="mt-3 text-xl" onClick={onFinish}>
        See You Soon 🌸
      </CuteButton>
    </Screen>
  );
}