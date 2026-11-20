import type { ReactNode } from "react";

export type TagVariant = "accent" | "light" | "onDark";

const VARIANT_CLASSES: Record<TagVariant, string> = {
  accent: "bg-accent text-ink",
  light: "bg-surface text-ink",
  onDark: "bg-dark-3 text-pill-text",
};

type TagProps = {
  children: ReactNode;
  variant?: TagVariant;
};

export function Tag({ children, variant = "accent" }: TagProps) {
  return (
    <span
      className={`inline-flex items-center rounded-pill px-3 py-1.5 text-13 leading-120 font-semibold ${VARIANT_CLASSES[variant]}`}
    >
      {children}
    </span>
  );
}
