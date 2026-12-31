import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectsBrowser } from "@/components/projects/ProjectsBrowser";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getSectionHref } from "@/lib/navigation";
import { PROJECTS, PROJECT_TYPES, getUsedProjectTypes } from "@/lib/projects";

const SECTION_TITLE = "Recent work we're proud of.";
const CTA_PROMPT = "Have a project like these in mind?";

export function Projects() {
  const items = PROJECTS.map((project) => ({
    slug: project.slug,
    type: project.type,
    card: <ProjectCard project={project} />,
  }));

  return (
    <section id="projects" data-theme="light" className="bg-surface py-18 lg:py-30">
      <Container className="flex flex-col gap-6 lg:gap-10">
        <SectionHeading title={SECTION_TITLE} />
        <ProjectsBrowser types={getUsedProjectTypes(PROJECT_TYPES, PROJECTS)} items={items} />
        <div className="-mt-3 flex flex-col items-center gap-6 lg:mt-0 lg:flex-row lg:justify-center lg:pt-4">
          <p className="hidden text-18 font-medium text-ink lg:block">{CTA_PROMPT}</p>
          <Button href={getSectionHref("contact")} variant="secondary" width="fullOnMobile">
            Discuss Your Project
          </Button>
        </div>
      </Container>
    </section>
  );
}
