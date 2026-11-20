import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Stat } from "@/components/ui/Stat";
import { company } from "@/lib/company";
import { getSectionHref } from "@/lib/navigation";

const TAGLINE_HIGHLIGHT = "for growth";

const HIGHLIGHTS = [
  { value: String(company.services.length), label: "Core services" },
  { value: "End-to-end", label: "Design, build & support" },
  { value: "1 team", label: "One point of contact" },
  { value: company.location.city, label: company.location.region },
];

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
    <section className="bg-ink">
      <Container className="flex flex-col gap-7 pt-12 pb-14 lg:gap-10 lg:pt-28 lg:pb-24">
        <h1 className="max-w-hero-title text-44 leading-104 font-extrabold text-white lg:text-80 lg:leading-102">
          <Tagline text={company.tagline} />
        </h1>
        <p className="max-w-hero-lead text-16 leading-150 text-muted-dark lg:text-20 lg:leading-150 lg:tracking-normal">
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
        <div className="grid grid-cols-2 gap-6 border-t border-dark-3 pt-7 max-[359px]:gap-x-4 lg:grid-cols-4 lg:pt-10">
          {HIGHLIGHTS.map((highlight) => (
            <Stat
              key={highlight.label}
              value={highlight.value}
              label={highlight.label}
              size="hero"
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
