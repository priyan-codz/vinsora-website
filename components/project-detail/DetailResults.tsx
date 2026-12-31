import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Stat } from "@/components/ui/Stat";
import { Tag } from "@/components/ui/Tag";
import { getProjectAssetPath, type Project } from "@/lib/projects";

const SCREENSHOTS_LABEL = "Screenshots";

type DetailResultsProps = {
  project: Project;
};

function Screenshots({ project }: DetailResultsProps) {
  return (
    <div className="flex flex-col gap-4">
      <Eyebrow>{SCREENSHOTS_LABEL}</Eyebrow>
      <ul
        tabIndex={0}
        aria-label={SCREENSHOTS_LABEL}
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:px-0"
      >
        {project.detail.screenshots.map((fileName, index) => (
          <li
            key={fileName}
            className="relative h-110 w-55 shrink-0 snap-start overflow-hidden rounded-card-lg bg-linear-to-b from-shot-from to-shot-to lg:h-140 lg:w-auto"
          >
            <Image
              src={getProjectAssetPath(project.slug, fileName)}
              alt={`${project.title} screenshot ${index + 1}`}
              fill
              sizes="(min-width: 1024px) 384px, 220px"
              className="object-cover object-top"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function DetailResults({ project }: DetailResultsProps) {
  const { results, stack, screenshots } = project.detail;

  if (results.length + stack.length + screenshots.length === 0) {
    return null;
  }

  return (
    <section data-theme="light" className="bg-white py-16 lg:py-28">
      <Container className="flex flex-col gap-10 lg:gap-16">
        {results.length > 0 && (
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-3">
            {results.map((result) => (
              <Stat key={result.label} value={result.value} label={result.label} theme="light" />
            ))}
          </div>
        )}
        {stack.length > 0 && (
          <div className="flex flex-col gap-4">
            <Eyebrow>Tech stack</Eyebrow>
            <ul className="flex flex-wrap gap-2">
              {stack.map((item) => (
                <li key={item}>
                  <Tag variant="light">{item}</Tag>
                </li>
              ))}
            </ul>
          </div>
        )}
        {screenshots.length > 0 && <Screenshots project={project} />}
      </Container>
    </section>
  );
}
