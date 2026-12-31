import { Container } from "@/components/ui/Container";
import { Eyebrow, type EyebrowTone } from "@/components/ui/Eyebrow";
import type { Project } from "@/lib/projects";

const FACT_COLUMN_CLASSES: Record<number, string> = {
  1: "lg:grid-cols-1",
  2: "lg:grid-cols-2",
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
};

type FactItem = {
  label: string;
  value: string | null;
};

function hasValue(fact: FactItem): fact is { label: string; value: string } {
  return fact.value !== null && fact.value.trim() !== "";
}

type DetailOverviewProps = {
  project: Project;
};

function StoryBlock({
  eyebrow,
  tone,
  title,
  text,
}: {
  eyebrow: string;
  tone: EyebrowTone;
  title: string;
  text: string;
}) {
  return (
    <div className="flex flex-col gap-4 lg:pr-12">
      <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
      <h2 className="text-26 leading-115 font-heading tracking-display text-ink lg:text-32 lg:leading-115">
        {title}
      </h2>
      <p className="text-16 leading-155 text-muted lg:text-18">{text}</p>
    </div>
  );
}

export function DetailOverview({ project }: DetailOverviewProps) {
  const { facts, problem, solution } = project.detail;
  const factItems = [
    { label: "Client", value: facts.client },
    { label: "Service", value: facts.service },
    { label: "Timeline", value: facts.timeline },
    { label: "Platforms", value: facts.platforms },
  ].filter(hasValue);

  return (
    <section data-theme="light" className="bg-white py-16 lg:py-28">
      <Container className="flex flex-col gap-10 lg:gap-18">
        <dl
          className={`grid grid-cols-2 gap-x-6 gap-y-5 border-y border-border py-6 ${FACT_COLUMN_CLASSES[factItems.length] ?? "lg:grid-cols-4"}`}
        >
          {factItems.map((fact) => (
            <div key={fact.label} className="flex min-w-0 flex-col gap-1">
              <dt>
                <Eyebrow>{fact.label}</Eyebrow>
              </dt>
              <dd className="text-18 font-semibold break-words text-ink">{fact.value}</dd>
            </div>
          ))}
        </dl>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-6">
          <StoryBlock
            eyebrow="The problem"
            tone="muted"
            title={problem.title}
            text={problem.text}
          />
          <StoryBlock
            eyebrow="Our solution"
            tone="solution"
            title={solution.title}
            text={solution.text}
          />
        </div>
      </Container>
    </section>
  );
}
