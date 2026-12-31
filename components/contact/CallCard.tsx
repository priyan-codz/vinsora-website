import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { getPhoneDisplay, getPhoneHref, getWhatsAppHref } from "@/lib/phone";

const CALL_LABEL = "Call us directly";

export function CallCard() {
  const phoneDisplay = getPhoneDisplay();
  const phoneHref = getPhoneHref();
  const whatsAppHref = getWhatsAppHref();

  return (
    <div className="flex flex-col gap-4 rounded-card bg-surface p-6 lg:flex-row lg:items-center">
      <span
        aria-hidden="true"
        className="hidden size-12 shrink-0 place-items-center rounded-full bg-accent text-ink xl:grid"
      >
        <Icon name="phone" />
      </span>
      <div className="flex flex-col gap-1">
        <p className="text-14 leading-120 font-medium text-muted-on-surface">{CALL_LABEL}</p>
        <a
          href={phoneHref}
          className="self-start text-26 leading-120 font-heading whitespace-nowrap text-ink lg:text-22 lg:leading-120 xl:text-24 xl:leading-120"
        >
          {phoneDisplay}
        </a>
      </div>
      <Button href={phoneHref} width="full" className="lg:hidden">
        Call Now
      </Button>
      {whatsAppHref && (
        <Button
          href={whatsAppHref}
          isExternal
          variant="secondary"
          width="fullOnMobile"
          className="lg:ml-auto"
        >
          WhatsApp
          <span className="sr-only"> us (opens in a new tab)</span>
        </Button>
      )}
    </div>
  );
}
