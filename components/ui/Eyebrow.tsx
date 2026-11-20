import type { ReactNode } from "react";

export type EyebrowTone = "muted" | "mutedOnSurface" | "accent" | "solution";

const TONE_CLASSES: Record<EyebrowTone, string> = {
  muted: "text-muted",
  mutedOnSurface: "text-muted-on-surface",
  accent: "text-accent",
  solution: "text-solution",
};

type EyebrowProps = {
  children: ReactNode;
  tone?: EyebrowTone;
};

export function Eyebrow({ children, tone = "muted" }: EyebrowProps) {
  return (
    <p
      className={`text-12 leading-120 font-semibold tracking-eyebrow uppercase lg:text-13 ${TONE_CLASSES[tone]}`}
    >
      {children}
    </p>
  );
}
