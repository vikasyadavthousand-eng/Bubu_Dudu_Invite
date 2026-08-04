import { motion } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Screen({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -30, scale: 0.97 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "relative z-20 mx-auto flex min-h-screen w-full max-w-2xl flex-col items-center justify-center gap-6 px-5 py-16 text-center",
        className,
      )}
    >
      {children}
    </motion.section>
  );
}

export function Character({
  src,
  alt,
  className,
  float = true,
}: {
  src: string;
  alt: string;
  className?: string;
  float?: boolean;
}) {
  return (
    <motion.img
      src={src}
      alt={alt}
      width={768}
      height={768}
      className={cn("drop-shadow-[0_20px_35px_rgba(255,93,143,0.28)]", className)}
      initial={{ scale: 0.8, opacity: 0 }}
      animate={
        float
          ? { scale: 1, opacity: 1, y: [0, -12, 0], rotate: [-2, 2, -2] }
          : { scale: 1, opacity: 1 }
      }
      transition={{
        scale: { type: "spring", stiffness: 160, damping: 14 },
        opacity: { duration: 0.4 },
        y: { duration: 3.6, repeat: Infinity, ease: "easeInOut" },
        rotate: { duration: 5.2, repeat: Infinity, ease: "easeInOut" },
      }}
    />
  );
}