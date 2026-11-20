import { Icon, type IconName } from "@/components/ui/Icon";

type IconBoxProps = {
  name: IconName;
};

export function IconBox({ name }: IconBoxProps) {
  return (
    <span className="grid size-12 shrink-0 place-items-center rounded-icon-sm bg-accent text-ink">
      <Icon name={name} />
    </span>
  );
}
