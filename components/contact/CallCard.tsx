import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { getPhoneDisplay, getPhoneHref, getWhatsAppHref } from "@/lib/phone";

const CALL_LABEL = "Call us directly";

export function CallCard() {
  const phoneDisplay = getPhoneDisplay();
  const phoneHref = getPhoneHref();
  const whatsAppHref = getWhatsAppHref();

  return (
    <div className="flex flex-col gap-4 rounded-card border border-dark-3 bg-dark-2 p-5 lg:flex-row lg:items-center lg:p-6">
      <span
        aria-hidden="true"
        className="hidden size-12 shrink-0 place-items-center rounded-full bg-dark-3 text-white lg:grid"
      >
        <Icon name="phone" />
      </span>
      <div className="flex flex-col gap-1">
        <p className="text-14 leading-120 font-medium text-muted-dark">{CALL_LABEL}</p>
        <a
          href={phoneHref}
          className="self-start text-26 leading-120 font-extrabold text-accent lg:text-28 lg:leading-120"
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
          variant="onDark"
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
