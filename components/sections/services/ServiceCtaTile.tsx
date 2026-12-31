import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { getSectionHref } from "@/lib/navigation";

const CTA_TITLE = "Not sure what you need?";
const CTA_TEXT = "Tell us about your project and we'll suggest the right solution.";

export function ServiceCtaTile() {
  const contactHref = getSectionHref("contact");

  return (
    <div
      data-theme="dark"
      className="flex h-full flex-col gap-3 rounded-card bg-ink p-6 lg:gap-3.5 lg:p-7"
    >
      <span
        aria-hidden="true"
        className="hidden size-12 place-items-center rounded-full bg-dark-3 text-white lg:grid"
      >
        <Icon name="phone" />
      </span>
      <h3 className="text-20 font-extrabold text-white">{CTA_TITLE}</h3>
      <p className="text-15 leading-150 text-muted-dark">{CTA_TEXT}</p>
      <a
        href={contactHref}
        className="hidden items-center gap-2 self-start text-15 leading-120 font-semibold text-accent lg:inline-flex"
      >
        Talk to us
        <Icon name="arrow-right" />
      </a>
      <Button href={contactHref} width="full" className="lg:hidden">
        Talk to Us
      </Button>
    </div>
  );
}
