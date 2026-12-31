"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties, MouseEvent, PointerEvent } from "react";
import { Icon } from "@/components/ui/Icon";
import { getProjectBySlug, getProjectHref } from "@/lib/projects";
import { REDUCED_MOTION_QUERY, useMediaQuery } from "@/lib/use-media-query";
import { getPanelPlacement, getShortestTarget, wrapIndex } from "@/lib/showcase";

const PANELS = [
  {
    slug: "kollywood-games",
    site: "/images/hero/kollywood-games.jpg",
    phone: { src: "/images/kollywood-games/home.jpg", width: 736, height: 1670 },
  },
  {
    slug: "urbanbites",
    site: "/images/hero/urbanbites.jpg",
    phone: { src: "/images/hero/urbanbites-phone.jpg", width: 414, height: 736 },
  },
  {
    slug: "kari-motors",
    site: "/images/hero/speedway.jpg",
    phone: { src: "/images/hero/speedway-phone.jpg", width: 414, height: 736 },
  },
  {
    slug: "ironforge",
    site: "/images/hero/ironforge.jpg",
    phone: { src: "/images/hero/ironforge-phone.jpg", width: 414, height: 736 },
  },
];

const COUNT = PANELS.length;
const HOLD_MS = 4500;
const DRAG_CLICK_LIMIT = 8;
const SITE_EDGES = [-3, -6, -9];
const PHONE_EDGES = [-2, -4, -6];
const STEP_BUTTON =
  "grid size-11 place-items-center rounded-full border border-border bg-white text-ink transition-colors hover:bg-surface";

export function HeroShowcase() {
  const isReducedMotion = useMediaQuery(REDUCED_MOTION_QUERY, true);
  const [active, setActive] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const panelRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const motion = useRef({
    position: 0,
    target: 0,
    isAuto: true,
    isHeld: false,
    isDragging: false,
    dragX: 0,
    dragDistance: 0,
    lastTurn: 0,
  });

  const goTo = useCallback((target: number) => {
    motion.current.target = target;
    motion.current.isAuto = false;
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) {
      return;
    }
    const state = motion.current;
    let frame = 0;
    let previous = performance.now();
    state.lastTurn = previous;

    const draw = (now: number) => {
      const seconds = Math.min(now - previous, 50) / 1000;
      previous = now;
      if (state.isHeld || state.isDragging || !state.isAuto || isReducedMotion) {
        state.lastTurn = now;
      } else if (now - state.lastTurn > HOLD_MS) {
        state.target += 1;
        state.lastTurn = now;
      }
      if (!state.isDragging) {
        const ease = isReducedMotion ? 1 : 1 - Math.exp(-seconds * 4.5);
        state.position += (state.target - state.position) * ease;
      }
      panelRefs.current.forEach((panel, index) => {
        if (panel) {
          const placement = getPanelPlacement(index - state.position, COUNT);
          panel.style.transform = placement.transform;
          panel.style.setProperty("--dim", placement.dim);
        }
      });
      setActive(wrapIndex(Math.round(state.position), COUNT));
      frame = requestAnimationFrame(draw);
    };

    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) {
        previous = performance.now();
        state.lastTurn = previous;
        frame = requestAnimationFrame(draw);
      }
    });
    observer.observe(stage);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [isReducedMotion]);

  useEffect(() => {
    const state = motion.current;

    const handleMove = (event: globalThis.PointerEvent) => {
      const stage = stageRef.current;
      if (!state.isDragging || !stage) {
        return;
      }
      const delta = event.clientX - state.dragX;
      state.dragX = event.clientX;
      state.dragDistance += Math.abs(delta);
      state.position -= delta / (stage.clientWidth * 0.55);
      state.target = state.position - (delta / stage.clientWidth) * 6;
    };

    const handleEnd = () => {
      if (state.isDragging) {
        state.isDragging = false;
        state.target = Math.round(state.target);
      }
    };

    window.addEventListener("pointermove", handleMove);
    window.addEventListener("pointerup", handleEnd);
    window.addEventListener("pointercancel", handleEnd);
    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerup", handleEnd);
      window.removeEventListener("pointercancel", handleEnd);
    };
  }, []);

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) {
      return;
    }
    const state = motion.current;
    state.isDragging = true;
    state.isAuto = false;
    state.dragX = event.clientX;
    state.dragDistance = 0;
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") {
      return;
    }
    motion.current.isHeld = true;
  };

  const handlePointerLeave = () => {
    motion.current.isHeld = false;
  };

  const handlePanelClick = (event: MouseEvent<HTMLAnchorElement>, index: number) => {
    const state = motion.current;
    if (event.detail > 0 && state.dragDistance > DRAG_CLICK_LIMIT) {
      event.preventDefault();
      return;
    }
    if (index !== wrapIndex(Math.round(state.position), COUNT)) {
      event.preventDefault();
      goTo(getShortestTarget(state.target, index, COUNT));
    }
  };

  const handlePanelFocus = (index: number) => {
    if (!motion.current.isDragging) {
      goTo(getShortestTarget(motion.current.target, index, COUNT));
    }
  };

  const step = (direction: number) => goTo(Math.round(motion.current.target) + direction);

  return (
    <div className="-mx-5 flex flex-col [--w:min(72vw,440px)] lg:-mx-12 lg:h-full lg:justify-center lg:[--w:min(30vw,432px)]">
      <div className="mask-[linear-gradient(to_right,transparent_2%,rgb(0_0_0/0.12)_6%,rgb(0_0_0/0.45)_11%,rgb(0_0_0/0.85)_15%,black_18%,black_84%,rgb(0_0_0/0.75)_88%,rgb(0_0_0/0.3)_93%,transparent_98%)]">
        <div
          ref={stageRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="relative h-[calc(var(--w)*0.9)] cursor-grab touch-pan-y select-none active:cursor-grabbing"
          style={{ perspective: "calc(var(--w) * 2.6)" }}
        >
          <div className="absolute inset-0 transform-3d" style={{ transform: "rotateX(-9deg)" }}>
            {PANELS.map((panel, index) => {
              const placement = getPanelPlacement(index, COUNT);
              const title = getProjectBySlug(panel.slug)?.title ?? "";
              return (
                <Link
                  key={panel.slug}
                  ref={(node) => {
                    panelRefs.current[index] = node;
                  }}
                  href={getProjectHref(panel.slug)}
                  aria-label={`${title}, view project`}
                  draggable={false}
                  onClick={(event) => handlePanelClick(event, index)}
                  onFocus={(event) => {
                    if (event.currentTarget.matches(":focus-visible")) {
                      handlePanelFocus(index);
                    }
                  }}
                  className="absolute top-1/2 left-1/2 block aspect-video w-(--w) transform-3d"
                  style={
                    { transform: placement.transform, "--dim": placement.dim } as CSSProperties
                  }
                >
                  {SITE_EDGES.map((depth) => (
                    <span
                      key={depth}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-video bg-border"
                      style={{ transform: `translateZ(${depth}px)` }}
                    />
                  ))}
                  <span className="absolute inset-0 overflow-hidden rounded-video border border-border bg-white">
                    <Image
                      src={panel.site}
                      alt=""
                      fill
                      priority={index === 0}
                      draggable={false}
                      sizes="(min-width: 1024px) 432px, 72vw"
                      className="object-cover"
                    />
                    <span className="absolute inset-0 bg-white opacity-(--dim)" />
                  </span>
                  <span
                    className="absolute right-[-5%] bottom-[-12%] w-[21%] transform-3d"
                    style={{
                      aspectRatio: `${panel.phone.width} / ${panel.phone.height}`,
                      transform: "translateZ(calc(var(--w) * 0.16))",
                    }}
                  >
                    {PHONE_EDGES.map((depth) => (
                      <span
                        key={depth}
                        aria-hidden="true"
                        className="absolute inset-0 rounded-video bg-dark-3"
                        style={{ transform: `translateZ(${depth}px)` }}
                      />
                    ))}
                    <span className="absolute inset-0 overflow-hidden rounded-video border-2 border-ink bg-ink lg:border-3">
                      <Image
                        src={panel.phone.src}
                        alt=""
                        fill
                        priority={index === 0}
                        draggable={false}
                        sizes="(min-width: 1024px) 120px, 18vw"
                        className="object-cover"
                      />
                      <span className="absolute inset-0 bg-white opacity-(--dim)" />
                    </span>
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
      <div className="relative flex items-center justify-center gap-4">
        <button
          type="button"
          aria-label="Previous website"
          onClick={() => step(-1)}
          className={STEP_BUTTON}
        >
          <Icon name="arrow-left" />
        </button>
        <p className="w-44 text-center text-16 font-semibold text-ink">
          {getProjectBySlug(PANELS[active].slug)?.title}
        </p>
        <button
          type="button"
          aria-label="Next website"
          onClick={() => step(1)}
          className={STEP_BUTTON}
        >
          <Icon name="arrow-right" />
        </button>
      </div>
    </div>
  );
}
