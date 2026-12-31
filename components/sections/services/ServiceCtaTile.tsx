import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { getSectionHref } from "@/lib/navigation";

const CTA_TITLE = "Not sure what you need?";
const CTA_TEXT = "Tell us about your project and we'll suggest the right solution.";

export function ServiceCtaTile() {
  const contactHref = getSectionHref("contact");

  return (
    <div
      data-theme="light"
      className="flex h-full flex-col gap-4 rounded-card border border-accent bg-accent p-6"
    >
      <Icon name="phone" size={28} className="hidden shrink-0 text-ink lg:block" />
      <h3 className="text-20 font-heading text-ink">{CTA_TITLE}</h3>
      <p className="text-15 leading-150 text-ink">{CTA_TEXT}</p>
      <a
        href={contactHref}
        className="hidden items-center gap-2 self-start text-15 leading-120 font-semibold text-ink lg:inline-flex"
      >
        Talk to us
        <Icon name="arrow-right" />
      </a>
      <Button href={contactHref} variant="solid" width="full" className="lg:hidden">
        Talk to Us
      </Button>
    </div>
  );
}
