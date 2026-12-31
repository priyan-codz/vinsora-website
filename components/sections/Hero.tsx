import { HeroShowcase } from "@/components/sections/hero/HeroShowcase";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { company } from "@/lib/company";
import { getSectionHref } from "@/lib/navigation";

const TAGLINE_HIGHLIGHT = "for growth";

function Tagline({ text }: { text: string }) {
  const index = text.indexOf(TAGLINE_HIGHLIGHT);
  if (index === -1) {
    return <>{text}</>;
  }
  return (
    <>
      {text.slice(0, index)}
      <span className="text-accent">{TAGLINE_HIGHLIGHT}</span>
      {text.slice(index + TAGLINE_HIGHLIGHT.length)}
    </>
  );
}

export function Hero() {
  return (
    <section data-theme="dark" className="overflow-hidden bg-ink">
      <Container className="grid gap-x-12 pt-10 pb-12 lg:grid-cols-2 lg:grid-rows-[auto_auto] lg:py-20">
        <h1 className="text-44 leading-104 font-extrabold text-white lg:self-end lg:text-56 xl:text-80 xl:leading-102">
          <Tagline text={company.tagline} />
        </h1>
        <div className="-mx-5 mt-4 min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mx-0 lg:mt-0 lg:self-center">
          <HeroShowcase />
        </div>
        <div className="mt-8 flex flex-col gap-7 lg:col-start-1 lg:row-start-2 lg:mt-9 lg:gap-9">
          <p className="max-w-hero-lead text-16 leading-150 text-muted-dark lg:max-w-120 lg:text-20 lg:leading-150 lg:tracking-normal">
            {company.about[0]}
          </p>
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-4">
            <Button href={getSectionHref("contact")} width="fullOnMobile">
              Start a Project
            </Button>
            <Button href={getSectionHref("projects")} variant="onDark" width="fullOnMobile">
              View Our Work
            </Button>
          </div>
          <a
            href={company.parent.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${company.parent.endorsement} (opens in a new tab)`}
            className="self-start text-14 font-medium text-muted-dark underline underline-offset-4 lg:hidden"
          >
            {company.parent.endorsement}
          </a>
        </div>
      </Container>
    </section>
  );
}
