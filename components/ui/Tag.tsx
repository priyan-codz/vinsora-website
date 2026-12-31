import type { ReactNode } from "react";

type TagProps = {
  children: ReactNode;
};

export function Tag({ children }: TagProps) {
  return (
    <span className="inline-flex items-center rounded-pill bg-surface px-3 py-1.5 text-13 leading-120 font-semibold text-ink">
      {children}
    </span>
  );
}
