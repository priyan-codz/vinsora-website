"use client";

import { REDUCED_MOTION_QUERY, useMediaQuery } from "@/lib/use-media-query";

type PreviewVideoProps = {
  src: string;
  poster: string;
};

function muteVideo(node: HTMLVideoElement | null) {
  if (node) {
    node.defaultMuted = true;
    node.muted = true;
  }
}

export function PreviewVideo({ src, poster }: PreviewVideoProps) {
  const isReducedMotion = useMediaQuery(REDUCED_MOTION_QUERY, true);

  if (isReducedMotion) {
    return null;
  }

  return (
    <video
      ref={muteVideo}
      src={src}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      aria-hidden="true"
      tabIndex={-1}
      className="absolute inset-0 size-full object-cover"
    />
  );
}
