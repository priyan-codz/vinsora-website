import { VideoModal } from "@/components/project-detail/VideoModal";
import { Container } from "@/components/ui/Container";
import { VideoFrame } from "@/components/ui/VideoFrame";
import { getProjectMedia, type Project } from "@/lib/projects";

const VIDEO_CAPTION = "Full walkthrough · plays with sound on click";

type DetailVideoProps = {
  project: Project;
};

export function DetailVideo({ project }: DetailVideoProps) {
  const media = getProjectMedia(project);

  if (!media && project.status) {
    return null;
  }

  return (
    <section data-theme="light" className="bg-white">
      <Container className="pb-10 lg:pb-24">
        <VideoModal
          label={`Play ${project.title} walkthrough`}
          tint={project.tint}
          src={media?.full}
          mobileSrc={media?.fullMobile}
        >
          <VideoFrame
            tint={project.tint}
            poster={media?.poster}
            caption={VIDEO_CAPTION}
            duration={project.detail.duration}
          />
        </VideoModal>
      </Container>
    </section>
  );
}
