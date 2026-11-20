import { Eyebrow, type EyebrowTone } from "@/components/ui/Eyebrow";

export type SectionHeadingVariant = "default" | "about";

const VARIANT_CLASSES: Record<SectionHeadingVariant, { root: string; title: string }> = {
  default: { root: "gap-4", title: "" },
  about: { root: "gap-5", title: "leading-110 lg:leading-108" },
};

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  variant?: SectionHeadingVariant;
  eyebrowTone?: EyebrowTone;
};

export function SectionHeading({
  eyebrow,
  title,
  variant = "default",
  eyebrowTone = "muted",
}: SectionHeadingProps) {
  const styles = VARIANT_CLASSES[variant];

  return (
    <div className={`flex flex-col ${styles.root}`}>
      {eyebrow ? <Eyebrow tone={eyebrowTone}>{eyebrow}</Eyebrow> : null}
      <h2 className={`text-32 font-extrabold text-ink lg:text-48 ${styles.title}`.trim()}>
        {title}
      </h2>
    </div>
  );
}
