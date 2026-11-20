import { company } from "@/lib/company";

export type LogoTheme = "dark" | "light";

type LogoProps = {
  theme?: LogoTheme;
};

export function Logo({ theme = "dark" }: LogoProps) {
  const textColor = theme === "dark" ? "text-white" : "text-ink";

  return (
    <span className="inline-flex items-center gap-2.5">
      <span
        aria-hidden="true"
        className="grid size-8 place-items-center rounded-logo bg-accent text-18 font-extrabold text-ink"
      >
        {company.logoText.charAt(0)}
      </span>
      <span className={`text-20 font-extrabold tracking-logo ${textColor}`}>
        {company.logoText}
      </span>
    </span>
  );
}
