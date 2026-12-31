import { Icon, type IconName } from "@/components/ui/Icon";

type IconBoxProps = {
  name: IconName;
};

export function IconBox({ name }: IconBoxProps) {
  return <Icon name={name} size={28} className="shrink-0 text-ink" />;
}
