import { ValuesRow } from "@/components/sections/about/ValuesRow";
import { VisionMission } from "@/components/sections/about/VisionMission";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { company } from "@/lib/company";

export function About() {
  const [lead, ...paragraphs] = company.about;

  return (
    <section id="about" data-theme="light" className="bg-white py-18 lg:py-30">
      <Container className="flex flex-col gap-6 lg:gap-18">
        <div className="flex flex-col gap-5 lg:flex-row lg:gap-20">
          <div className="lg:w-105 lg:shrink-0">
            <SectionHeading title={`About ${company.name}`} variant="about" />
          </div>
          <div className="flex flex-col gap-5">
            <p className="text-18 leading-145 font-semibold tracking-heading text-ink lg:text-22 lg:leading-145">
              {lead}
            </p>
            {paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-16 leading-155 text-muted lg:text-18">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
        <VisionMission />
        <ValuesRow />
      </Container>
    </section>
  );
}
