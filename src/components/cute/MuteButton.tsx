import { Volume2, VolumeX } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { isMuted, setMuted, subscribeMuted } from "@/lib/sfx";

export function MuteButton() {
  const [muted, setLocal] = useState(false);

  useEffect(() => {
    setLocal(isMuted());
    const unsub = subscribeMuted(setLocal);
    return () => {
      unsub();
    };
  }, []);

  return (
    <motion.button
      type="button"
      onClick={() => setMuted(!muted)}
      aria-label={muted ? "Unmute sounds" : "Mute sounds"}
      whileHover={{ scale: 1.12, rotate: 6 }}
      whileTap={{ scale: 0.9 }}
      className="glass-card fixed right-4 top-4 z-50 grid h-11 w-11 place-items-center rounded-full text-primary"
    >
      {muted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
    </motion.button>
  );
}