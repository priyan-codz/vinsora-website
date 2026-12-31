import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { getSectionHref } from "@/lib/navigation";
import { getPhoneDisplay, getPhoneHref } from "@/lib/phone";

const CTA_TITLE = "Want something like this?";
const CTA_TEXT = "Tell us about your idea and get a fixed quote within one business day.";

export function DetailCta() {
  const contactHref = getSectionHref("contact", "/");

  return (
    <section data-theme="light" className="bg-accent py-16 lg:py-28">
      <Container className="flex flex-col items-start gap-6 lg:grid lg:grid-cols-2">
        <h2 className="text-32 font-heading text-ink lg:text-56">{CTA_TITLE}</h2>
        <div className="flex w-full flex-col gap-6 lg:gap-8">
          <p className="text-16 leading-150 text-ink lg:text-20 lg:leading-150 lg:tracking-normal">
            {CTA_TEXT}
          </p>
          <div className="flex w-full flex-col gap-3 lg:w-auto lg:flex-row lg:items-center">
            <Button href={contactHref} variant="solid" width="fullOnMobile">
              Start a Project
            </Button>
            <Button href={getPhoneHref(contactHref)} variant="secondary" width="fullOnMobile">
              <span className="lg:hidden">Call Now</span>
              <span className="hidden lg:inline">{`Call ${getPhoneDisplay()}`}</span>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
