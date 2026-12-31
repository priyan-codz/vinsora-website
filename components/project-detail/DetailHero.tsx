import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Tag } from "@/components/ui/Tag";
import { getSectionHref } from "@/lib/navigation";
import { getProjectTypeLabel, type Project } from "@/lib/projects";

type DetailHeroProps = {
  project: Project;
};

export function DetailHero({ project }: DetailHeroProps) {
  const tags = [
    { label: getProjectTypeLabel(project.type), variant: "onDark" as const },
    { label: project.detail.platform, variant: "onDark" as const },
    { label: project.status ?? project.year, variant: "onDark" as const },
  ];

  return (
    <section data-theme="dark" className="bg-ink">
      <Container className="flex flex-col gap-5 pt-8 pb-10 lg:gap-7 lg:pt-14 lg:pb-20">
        <Link
          href={getSectionHref("projects", "/")}
          className="inline-flex items-center gap-2 self-start text-15 font-semibold text-muted-dark"
        >
          <Icon name="arrow-left" />
          All projects
        </Link>
        <ul className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <li key={tag.label}>
              <Tag variant={tag.variant}>{tag.label}</Tag>
            </li>
          ))}
        </ul>
        <h1 className="text-44 leading-100 font-extrabold text-white lg:text-80 lg:leading-100">
          {project.title}
        </h1>
        <p className="max-w-detail-summary text-17 leading-150 text-muted-dark lg:text-22 lg:leading-150 lg:tracking-normal">
          {project.detail.summary}
        </p>
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          {project.storeUrl && (
            <Button href={project.storeUrl} isExternal width="fullOnMobile">
              Get it on Google Play
            </Button>
          )}
          {project.liveUrl && (
            <Button
              href={project.liveUrl}
              isExternal
              variant={project.storeUrl ? "onDark" : "primary"}
              width="fullOnMobile"
            >
              Visit Live Project
            </Button>
          )}
          <Button href={getSectionHref("contact", "/")} variant="onDark" width="fullOnMobile">
            Start a Similar Project
          </Button>
        </div>
      </Container>
    </section>
  );
}
