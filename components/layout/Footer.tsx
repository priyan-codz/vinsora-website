import Link from "next/link";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { LinkedInBadge } from "@/components/ui/LinkedInBadge";
import { Logo } from "@/components/ui/Logo";
import { company } from "@/lib/company";
import { getNavLinks, getSectionHref } from "@/lib/navigation";
import { getPhoneDisplay, getPhoneHref } from "@/lib/phone";
import { PROJECT_TYPES } from "@/lib/projects";

const COPYRIGHT_YEAR = new Date().getFullYear();
const LINK_CLASSES = "text-14 leading-135 text-muted-dark lg:text-15 lg:leading-130";

type FooterProps = {
  anchorBase?: string;
};

function FooterColumn({
  title,
  className,
  children,
}: {
  title: string;
  className: string;
  children: ReactNode;
}) {
  return (
    <div className={`flex flex-col gap-2.5 lg:gap-3 ${className}`}>
      <h2 className="text-14 leading-120 font-semibold text-white">{title}</h2>
      <ul className={`flex flex-col gap-2.5 lg:gap-3 ${LINK_CLASSES}`}>{children}</ul>
    </div>
  );
}

export function Footer({ anchorBase = "" }: FooterProps) {
  const servicesHref = getSectionHref("services", anchorBase);
  const phoneHref = getPhoneHref(getSectionHref("contact", anchorBase));

  return (
    <footer data-theme="dark" className="border-t border-dark-3 bg-ink">
      <Container className="flex flex-col gap-7 pt-12 pb-8 lg:gap-12 lg:pt-16 lg:pb-10">
        <div className="flex flex-col gap-7 lg:flex-row lg:justify-between">
          <div className="flex flex-col items-start gap-3 lg:gap-4">
            <Logo />
            <p className="text-15 text-muted-dark lg:max-w-footer-tagline">{company.tagline}</p>
            <a
              href={company.contact.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${company.name} on LinkedIn (opens in a new tab)`}
              className="rounded-full"
            >
              <LinkedInBadge variant="dark" />
            </a>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-7 lg:flex-nowrap lg:gap-16">
            <FooterColumn title="Company" className="w-40.75 lg:w-auto">
              {getNavLinks(anchorBase).map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </FooterColumn>
            <FooterColumn title="Services" className="w-40.75 lg:w-auto">
              {PROJECT_TYPES.map((type) => (
                <li key={type.key}>
                  <a href={servicesHref}>{type.label}</a>
                </li>
              ))}
            </FooterColumn>
            <FooterColumn title="Contact" className="w-full lg:w-auto">
              <li>
                <a href={phoneHref}>{getPhoneDisplay()}</a>
              </li>
              {company.contact.address.lines.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </FooterColumn>
          </div>
        </div>
        <div className="flex flex-col gap-2 border-t border-dark-3 pt-5 text-13 text-muted-dark lg:flex-row lg:justify-between lg:pt-6 lg:text-14">
          <p>
            {`© ${COPYRIGHT_YEAR} ${company.name}. All rights reserved. Part of `}
            <a
              href={company.parent.url}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-white"
            >
              {company.parent.name}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            .
          </p>
          <Link href="/privacy" className="self-start py-1 hover:text-white">
            Privacy Policy
          </Link>
        </div>
      </Container>
    </footer>
  );
}
