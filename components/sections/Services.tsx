import { ServiceCard } from "@/components/sections/services/ServiceCard";
import { ServiceCtaTile } from "@/components/sections/services/ServiceCtaTile";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { company } from "@/lib/company";

export function Services() {
  return (
    <section id="services" data-theme="light" className="bg-surface py-18 lg:py-30">
      <Container className="flex flex-col gap-5 lg:gap-14">
        <SectionHeading title="Our services" />
        <ul role="list" className="mt-2 grid gap-3 lg:mt-0 lg:grid-cols-4 lg:gap-6">
          {company.services.map((service) => (
            <li key={service.slug}>
              <ServiceCard service={service} />
            </li>
          ))}
          <li>
            <ServiceCtaTile />
          </li>
        </ul>
      </Container>
    </section>
  );
}
