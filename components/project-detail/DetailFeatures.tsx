import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { ProjectFeature } from "@/lib/projects";

type DetailFeaturesProps = {
  features: ProjectFeature[];
  isInProgress: boolean;
};

function formatFeatureNumber(index: number): string {
  return String(index + 1).padStart(2, "0");
}

export function DetailFeatures({ features, isInProgress }: DetailFeaturesProps) {
  return (
    <section data-theme="light" className="bg-surface py-16 lg:py-28">
      <Container className="flex flex-col gap-6 lg:gap-10">
        <SectionHeading
          eyebrow="Key features"
          title={isInProgress ? "What we're building" : "What we built"}
          eyebrowTone="mutedOnSurface"
        />
        <ol className="grid gap-3 lg:grid-cols-2 lg:gap-6">
          {features.map((feature, index) => (
            <li
              key={feature.title}
              className="flex flex-col gap-2.5 rounded-card bg-white p-5 lg:p-8"
            >
              <span
                aria-hidden="true"
                className="grid size-8 place-items-center rounded-badge bg-surface text-13 font-extrabold text-ink"
              >
                {formatFeatureNumber(index)}
              </span>
              <h3 className="text-20 font-extrabold text-ink">{feature.title}</h3>
              <p className="text-15 leading-150 text-muted">{feature.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
