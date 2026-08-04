import { motion } from "motion/react";
import { useEffect, useMemo, useState } from "react";

function useMounted() {
  const [m, setM] = useState(false);
  useEffect(() => setM(true), []);
  return m;
}

const rand = (min: number, max: number) => min + Math.random() * (max - min);

function Petals({ count = 16 }: { count?: number }) {
  const petals = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: rand(0, 100),
        size: rand(10, 22),
        delay: rand(0, 12),
        duration: rand(11, 20),
        drift: rand(-90, 90),
      })),
    [count],
  );

  return (
    <>
      {petals.map((p) => (
        <motion.div
          key={p.id}
          className="absolute -top-16 will-change-transform"
          style={{ left: `${p.left}%`, fontSize: p.size }}
          initial={{ y: -60, opacity: 0, rotate: 0 }}
          animate={{
            y: ["-5vh", "108vh"],
            x: [0, p.drift, p.drift * 0.4],
            rotate: [0, 220, 420],
            opacity: [0, 0.95, 0.9, 0],
          }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: "linear" }}
        >
          🌸
        </motion.div>
      ))}
    </>
  );
}

function Hearts({ count = 10 }: { count?: number }) {
  const hearts = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: rand(2, 98),
        size: rand(9, 20),
        delay: rand(0, 10),
        duration: rand(9, 16),
      })),
    [count],
  );

  return (
    <>
      {hearts.map((h) => (
        <motion.div
          key={h.id}
          className="absolute bottom-0 will-change-transform"
          style={{ left: `${h.left}%`, fontSize: h.size }}
          initial={{ y: 0, opacity: 0 }}
          animate={{
            y: ["10vh", "-105vh"],
            x: [0, rand(-40, 40), rand(-60, 60)],
            opacity: [0, 0.85, 0],
            scale: [0.7, 1.1, 0.9],
          }}
          transition={{ duration: h.duration, delay: h.delay, repeat: Infinity, ease: "easeOut" }}
        >
          💕
        </motion.div>
      ))}
    </>
  );
}

function Sparkles({ count = 8 }: { count?: number }) {
  const sparks = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: rand(4, 96),
        top: rand(6, 92),
        delay: rand(0, 9),
        size: rand(10, 20),
      })),
    [count],
  );

  return (
    <>
      {sparks.map((s) => (
        <motion.div
          key={s.id}
          className="absolute"
          style={{ left: `${s.left}%`, top: `${s.top}%`, fontSize: s.size }}
          animate={{ opacity: [0, 1, 0], scale: [0.4, 1.25, 0.4], rotate: [0, 90, 180] }}
          transition={{ duration: 3.4, delay: s.delay, repeat: Infinity, repeatDelay: rand(4, 9) }}
        >
          ✨
        </motion.div>
      ))}
    </>
  );
}

function ParallaxBlobs() {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      setOffset({
        x: (e.clientX / window.innerWidth - 0.5) * 40,
        y: (e.clientY / window.innerHeight - 0.5) * 40,
      });
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <>
      <motion.div
        className="absolute -left-24 top-[-10%] h-[26rem] w-[26rem] rounded-full bg-secondary/50 blur-3xl"
        animate={{ x: offset.x, y: offset.y, scale: [1, 1.08, 1] }}
        transition={{ x: { type: "spring", stiffness: 30 }, y: { type: "spring", stiffness: 30 }, scale: { duration: 12, repeat: Infinity } }}
      />
      <motion.div
        className="absolute -right-28 top-1/3 h-[30rem] w-[30rem] rounded-full bg-primary/25 blur-3xl"
        animate={{ x: -offset.x, y: -offset.y, scale: [1.05, 1, 1.05] }}
        transition={{ x: { type: "spring", stiffness: 24 }, y: { type: "spring", stiffness: 24 }, scale: { duration: 14, repeat: Infinity } }}
      />
      <motion.div
        className="absolute bottom-[-12%] left-1/4 h-[24rem] w-[24rem] rounded-full bg-blossom/70 blur-3xl"
        animate={{ x: offset.x * 0.6, y: -offset.y * 0.6 }}
        transition={{ type: "spring", stiffness: 20 }}
      />
    </>
  );
}

function CursorHearts() {
  const [trail, setTrail] = useState<Array<{ id: number; x: number; y: number }>>([]);

  useEffect(() => {
    let id = 0;
    let last = 0;
    const onMove = (e: PointerEvent) => {
      const now = Date.now();
      if (now - last < 90) return;
      last = now;
      const heart = { id: id++, x: e.clientX, y: e.clientY };
      setTrail((t) => [...t.slice(-14), heart]);
      window.setTimeout(() => setTrail((t) => t.filter((h) => h.id !== heart.id)), 1000);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-40">
      {trail.map((h) => (
        <motion.span
          key={h.id}
          className="absolute text-xs"
          style={{ left: h.x, top: h.y }}
          initial={{ opacity: 0.9, scale: 0.6, y: 0 }}
          animate={{ opacity: 0, scale: 1.3, y: -28 }}
          transition={{ duration: 0.95, ease: "easeOut" }}
        >
          💗
        </motion.span>
      ))}
    </div>
  );
}

export function Ambience() {
  const mounted = useMounted();
  if (!mounted) return null;

  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <ParallaxBlobs />
      </div>
      <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
        <Petals />
        <Hearts />
        <Sparkles />
      </div>
      <CursorHearts />
    </>
  );
}