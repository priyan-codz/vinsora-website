import Link from "next/link";
import { PreviewVideo } from "@/components/projects/PreviewVideo";
import { Icon } from "@/components/ui/Icon";
import { Tag } from "@/components/ui/Tag";
import { VideoFrame, type PlayButtonMode } from "@/components/ui/VideoFrame";
import { getProjectHref, getProjectMedia, getProjectTypeLabel, type Project } from "@/lib/projects";

const PREVIEW_CAPTION = "Preview · autoplay, muted, loop";

type ProjectCardProps = {
  project: Project;
};

function getPlayButton(project: Project): PlayButtonMode {
  if (getProjectMedia(project)) {
    return "reducedMotionOnly";
  }
  return project.status ? "never" : "always";
}

export function ProjectCard({ project }: ProjectCardProps) {
  const media = getProjectMedia(project);
  const descriptionId = `project-${project.slug}-description`;

  return (
    <Link
      href={getProjectHref(project.slug)}
      aria-label={`${project.title}, View Details`}
      aria-describedby={descriptionId}
      className="flex h-full flex-col rounded-card bg-ink p-3 transition-[translate,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-project hover:ring-2 hover:ring-accent hover:ring-inset focus-visible:-translate-y-1 focus-visible:shadow-project focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset motion-reduce:transition-none"
    >
      <VideoFrame
        tint={project.tint}
        size="card"
        poster={media?.poster}
        caption={media || project.status ? undefined : PREVIEW_CAPTION}
        duration={media || project.status ? undefined : project.duration}
        playButton={getPlayButton(project)}
      >
        {media && <PreviewVideo src={media.preview} poster={media.poster} />}
        {!media && project.status && (
          <span
            aria-hidden="true"
            className="absolute inset-0 flex items-end p-5 text-40 font-extrabold text-white"
          >
            {project.title}
          </span>
        )}
      </VideoFrame>
      <div className="flex flex-1 flex-col gap-3 px-3 pt-5 pb-3">
        <div className="flex items-center justify-between gap-3">
          <Tag>{getProjectTypeLabel(project.type)}</Tag>
          <span className="text-13 font-medium text-muted-dark">
            {project.status ?? project.year}
          </span>
        </div>
        <h3 className="text-22 font-extrabold text-white">{project.title}</h3>
        <p id={descriptionId} className="text-15 leading-150 text-muted-dark">
          {project.description}
        </p>
        <span className="mt-auto inline-flex items-center gap-2 pt-2 text-15 leading-120 font-semibold text-accent">
          View Details
          <Icon name="arrow-right" />
        </span>
      </div>
    </Link>
  );
}
