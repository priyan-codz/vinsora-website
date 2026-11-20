import { getConfigIconName } from "@/components/ui/Icon";
import { IconBox } from "@/components/ui/IconBox";
import type { CompanyValue } from "@/lib/company";

type ValueCardProps = {
  value: CompanyValue;
};

export function ValueCard({ value }: ValueCardProps) {
  const iconName = getConfigIconName(value.icon);

  return (
    <div className="flex h-full flex-col gap-3.5 rounded-card bg-surface p-6">
      {iconName && <IconBox name={iconName} />}
      <h3 className="text-18 font-extrabold text-ink">{value.title}</h3>
      <p className="text-15 leading-150 text-muted-on-surface">{value.text}</p>
    </div>
  );
}
