import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function Reveal({ children, className, delay = 0, y = 22 }: RevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.78,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

export function FourPointStar({
  className = "w-4 h-4",
  fill = "#141414",
}: {
  className?: string;
  fill?: string;
}) {
  return (
    <svg viewBox="-15 -15 30 30" className={className} aria-hidden="true">
      <path
        d="M0-15C1-4 3-1.6 13 0C3 1.6 1 4 0 15C-1 4-3 1.6-13 0C-3-1.6-1-4 0-15Z"
        fill={fill}
      />
    </svg>
  );
}

export function SectionEyebrow({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2.5 text-[11.5px] font-medium uppercase tracking-[0.18em] text-[#6f6e6a]",
        className
      )}
    >
      <span className="inline-block h-[2px] w-6 rounded-full bg-[#d9d7d2]" />
      <span>{children}</span>
    </div>
  );
}
