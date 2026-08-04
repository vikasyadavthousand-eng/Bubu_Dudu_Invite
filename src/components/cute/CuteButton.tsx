import { motion, type HTMLMotionProps } from "motion/react";
import { cn } from "@/lib/utils";
import { pop } from "@/lib/sfx";

type Variant = "primary" | "soft" | "ghost";

const styles: Record<Variant, string> = {
  primary: "bg-romance text-primary-foreground shadow-cute",
  soft: "glass-card text-secondary-foreground",
  ghost: "text-primary underline decoration-secondary decoration-2 underline-offset-4",
};

export function CuteButton({
  variant = "primary",
  className,
  glow,
  onClick,
  ...rest
}: HTMLMotionProps<"button"> & { variant?: Variant; glow?: boolean }) {
  return (
    <motion.button
      type="button"
      animate={{ y: [0, -4, 0] }}
      transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
      whileHover={{ scale: 1.07 }}
      whileTap={{ scale: 0.94 }}
      onClick={(e) => {
        pop();
        onClick?.(e);
      }}
      className={cn(
        "relative select-none rounded-full px-8 py-4 font-display text-lg font-bold tracking-tight",
        "transition-shadow focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/40",
        styles[variant],
        glow && "shadow-glow",
        className,
      )}
      {...rest}
    />
  );
}