export type LinkedInBadgeVariant = "brand" | "dark";

const VARIANT_CLASSES: Record<LinkedInBadgeVariant, string> = {
  brand: "bg-linkedin",
  dark: "bg-ink",
};

type LinkedInBadgeProps = {
  variant?: LinkedInBadgeVariant;
};

export function LinkedInBadge({ variant = "brand" }: LinkedInBadgeProps) {
  return (
    <span
      aria-hidden="true"
      className={`grid size-10 shrink-0 place-items-center rounded-full text-15 leading-100 font-semibold text-white ${VARIANT_CLASSES[variant]}`}
    >
      in
    </span>
  );
}
