import { getConfigIconName } from "@/components/ui/Icon";
import { IconBox } from "@/components/ui/IconBox";
import type { CompanyService } from "@/lib/company";

type ServiceCardProps = {
  service: CompanyService;
};

export function ServiceCard({ service }: ServiceCardProps) {
  const iconName = getConfigIconName(service.icon);

  return (
    <div className="flex h-full flex-col gap-4 rounded-card border border-card-border bg-white p-6 lg:p-7">
      {iconName && <IconBox name={iconName} />}
      <h3 className="text-20 font-extrabold text-ink">{service.title}</h3>
      <p className="text-15 leading-150 text-muted">{service.description}</p>
    </div>
  );
}
