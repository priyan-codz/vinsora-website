import { MobileMenu } from "@/components/layout/MobileMenu";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import { company } from "@/lib/company";
import { getNavLinks, getSectionHref } from "@/lib/navigation";
import { getPhoneDisplay, getPhoneHref, getWhatsAppHref } from "@/lib/phone";

type HeaderProps = {
  anchorBase?: string;
};

export function Header({ anchorBase = "" }: HeaderProps) {
  const navLinks = getNavLinks(anchorBase);
  const contactHref = getSectionHref("contact", anchorBase);
  const phoneDisplay = getPhoneDisplay();
  const phoneHref = getPhoneHref(contactHref);
  const whatsAppHref = getWhatsAppHref();

  return (
    <header className="sticky top-0 z-40 border-b border-white/8 bg-ink">
      <Container className="flex items-center justify-between py-3 lg:py-4.5">
        <div className="flex flex-col gap-2">
          <Logo />
          <a
            href={company.parent.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${company.parent.endorsement} (opens in a new tab)`}
            className="hidden text-12 leading-120 font-medium text-muted-dark transition-colors hover:text-white lg:block"
          >
            {company.parent.endorsement}
          </a>
        </div>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-10">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-16 font-medium text-nav transition-colors hover:text-white"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="hidden items-center gap-6 lg:flex">
          <a href={phoneHref} className="text-16 font-semibold text-white">
            {phoneDisplay}
          </a>
          <Button href={contactHref}>Start a Project</Button>
        </div>
        <div className="flex items-center gap-2.5 lg:hidden">
          {whatsAppHref && (
            <a
              href={whatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp us (opens in a new tab)"
              className="grid size-11 place-items-center rounded-full border border-line-dark text-white max-[359px]:hidden"
            >
              <Icon name="whatsapp" size={20} />
            </a>
          )}
          <a
            href={phoneHref}
            aria-label={`Call ${phoneDisplay}`}
            className="grid size-11 place-items-center rounded-full bg-accent text-ink"
          >
            <Icon name="phone" />
          </a>
          <MobileMenu
            navLinks={navLinks}
            contactHref={contactHref}
            phoneDisplay={phoneDisplay}
            phoneHref={phoneHref}
            whatsAppHref={whatsAppHref}
            locationLabel={company.location.short}
          />
        </div>
      </Container>
    </header>
  );
}
