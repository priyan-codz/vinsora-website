import type { ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";

export type PlayButtonMode = "always" | "reducedMotionOnly" | "never";
export type VideoFrameSize = "video" | "card";

const SIZE_CLASSES: Record<VideoFrameSize, string> = {
  video: "aspect-video",
  card: "h-50.75",
};

type VideoFrameProps = {
  tint: string;
  poster?: string;
  size?: VideoFrameSize;
  caption?: string;
  duration?: string;
  playButton?: PlayButtonMode;
  children?: ReactNode;
};

export function getVideoBackground(tint: string): string {
  return `linear-gradient(135deg, ${tint}, var(--color-video-end))`;
}

function PosterLayer({ src }: { src: string }) {
  return (
    <span
      aria-hidden="true"
      className="absolute inset-0 bg-cover bg-center"
      style={{ backgroundImage: `url(${src})` }}
    />
  );
}

function Chip({ children, className }: { children: ReactNode; className: string }) {
  return (
    <span
      className={`absolute rounded-pill px-2 py-1 leading-120 font-semibold text-white ${className}`}
    >
      {children}
    </span>
  );
}

export function VideoFrame({
  tint,
  poster,
  size = "video",
  caption,
  duration,
  playButton = "always",
  children,
}: VideoFrameProps) {
  const playVisibility = playButton === "reducedMotionOnly" ? "motion-safe:hidden" : "";

  return (
    <span
      className={`relative block w-full overflow-hidden rounded-video border border-border ${SIZE_CLASSES[size]}`}
      style={{ backgroundImage: getVideoBackground(tint) }}
    >
      {poster && <PosterLayer src={poster} />}
      {children}
      {playButton !== "never" && (
        <span
          aria-hidden="true"
          className={`absolute inset-0 grid place-items-center ${playVisibility}`.trim()}
        >
          <span className="grid size-14 place-items-center rounded-full bg-accent text-ink">
            <Icon name="play" className="translate-x-0.5" />
          </span>
        </span>
      )}
      {caption && <Chip className="top-3 left-3 bg-black/45 text-11">{caption}</Chip>}
      {duration && <Chip className="right-3 bottom-3 bg-black/60 text-12">{duration}</Chip>}
    </span>
  );
}
