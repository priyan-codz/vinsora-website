export type StatTheme = "dark" | "light";
export type StatSize = "default" | "hero";

const THEME_CLASSES: Record<StatTheme, { value: string; label: string }> = {
  dark: { value: "text-white", label: "text-muted-dark" },
  light: { value: "text-ink", label: "text-muted" },
};

const SIZE_CLASSES: Record<StatSize, string> = {
  default: "text-40",
  hero: "text-26 leading-108 tracking-display max-[359px]:text-22 lg:text-32 xl:text-40",
};

type StatProps = {
  value: string;
  label: string;
  theme?: StatTheme;
  size?: StatSize;
};

export function Stat({ value, label, theme = "dark", size = "default" }: StatProps) {
  const colors = THEME_CLASSES[theme];

  return (
    <div className="flex flex-col gap-1">
      <span className={`font-extrabold whitespace-nowrap ${SIZE_CLASSES[size]} ${colors.value}`}>
        {value}
      </span>
      <span className={`text-14 ${colors.label}`}>{label}</span>
    </div>
  );
}
