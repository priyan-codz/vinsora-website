import { company } from "@/lib/company";

export type LogoTheme = "dark" | "light";

type LogoProps = {
  theme?: LogoTheme;
};

const LETTERS = [
  "M1.5 -3 L12 22 L22.5 -3",
  "M31.5 0 V24",
  "M41.5 27 V1 L57.5 23 V-3",
  "M82 2.5 H71.75 A4.75 4.75 0 0 0 71.75 12 H75.75 A4.75 4.75 0 0 1 75.75 21.5 H65.5",
  "M97 2.5 H101 A9.5 9.5 0 0 1 101 21.5 H97 A9.5 9.5 0 0 1 97 2.5 Z",
  "M120 24 V2.5 H129 A5.75 5.75 0 0 1 129 14 H120 M127.5 13 L135 27",
];

const LAST_LETTER = "M141.5 27 L152 2 L162.5 27";

export function Logo({ theme = "dark" }: LogoProps) {
  const isDark = theme === "dark";

  return (
    <span className="flex">
      <svg
        role="img"
        aria-label={company.logoText}
        viewBox="0 0 164 24"
        fill="none"
        strokeWidth="5"
        strokeMiterlimit="10"
        className={`h-4.5 w-auto shrink-0 lg:h-5 ${isDark ? "text-white" : "text-ink"}`}
      >
        {LETTERS.map((path) => (
          <path key={path} d={path} stroke="currentColor" />
        ))}
        <path d={LAST_LETTER} className={isDark ? "stroke-accent" : "stroke-solution"} />
      </svg>
    </span>
  );
}
