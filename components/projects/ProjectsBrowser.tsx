"use client";

import { useRef, useState, type ReactNode } from "react";
import type { ProjectType } from "@/lib/projects";

const ALL_TYPES = "all";
const ALL_LABEL = "All";
const FILTER_LABEL = "Filter projects by type";
const LIST_LABEL = "Projects";
const SWIPE_HINT = "Swipe to see more projects";
const EMPTY_MESSAGE = "No projects in this category yet.";

export type ProjectCardItem = {
  slug: string;
  type: string;
  card: ReactNode;
};

type ProjectsBrowserProps = {
  types: ProjectType[];
  items: ProjectCardItem[];
};

function getActiveSlide(list: HTMLElement, count: number): number {
  const firstCard = list.firstElementChild;
  if (!(firstCard instanceof HTMLElement) || count === 0) {
    return 0;
  }
  if (list.scrollLeft + list.clientWidth >= list.scrollWidth - 1) {
    return count - 1;
  }
  const gap = parseFloat(getComputedStyle(list).columnGap) || 0;
  const step = firstCard.offsetWidth + gap;
  return Math.min(Math.round(list.scrollLeft / step), count - 1);
}

function FilterChip({
  label,
  isActive,
  onClick,
}: {
  label: string;
  isActive: boolean;
  onClick: () => void;
}) {
  const stateClasses = isActive
    ? "border-ink bg-ink text-white"
    : "border-border bg-white text-ink";

  return (
    <button
      type="button"
      aria-pressed={isActive}
      onClick={onClick}
      className={`shrink-0 rounded-pill border px-4 py-2.5 text-14 leading-120 font-semibold whitespace-nowrap lg:px-4.5 lg:text-15 ${stateClasses}`}
    >
      {label}
    </button>
  );
}

export function ProjectsBrowser({ types, items }: ProjectsBrowserProps) {
  const [activeType, setActiveType] = useState(ALL_TYPES);
  const [activeSlide, setActiveSlide] = useState(0);
  const listRef = useRef<HTMLUListElement>(null);
  const filters = [{ key: ALL_TYPES, label: ALL_LABEL }, ...types];
  const visibleItems =
    activeType === ALL_TYPES ? items : items.filter((item) => item.type === activeType);

  function handleFilterClick(typeKey: string) {
    setActiveType(typeKey);
    setActiveSlide(0);
    listRef.current?.scrollTo({ left: 0 });
  }

  function handleListScroll() {
    if (listRef.current) {
      setActiveSlide(getActiveSlide(listRef.current, visibleItems.length));
    }
  }

  return (
    <>
      <div
        role="group"
        aria-label={FILTER_LABEL}
        className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0"
      >
        {filters.map((filter) => (
          <FilterChip
            key={filter.key}
            label={filter.label}
            isActive={filter.key === activeType}
            onClick={() => handleFilterClick(filter.key)}
          />
        ))}
      </div>
      {visibleItems.length === 0 ? (
        <p role="status" className="text-16 text-muted-on-surface">
          {EMPTY_MESSAGE}
        </p>
      ) : (
        <ul
          ref={listRef}
          role="list"
          aria-label={LIST_LABEL}
          onScroll={handleListScroll}
          className="no-scrollbar -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 lg:mx-0 lg:grid lg:auto-rows-fr lg:grid-cols-3 lg:gap-x-6 lg:gap-y-8 lg:overflow-visible lg:px-0"
        >
          {visibleItems.map((item) => (
            <li key={item.slug} className="w-75 shrink-0 snap-start lg:w-auto">
              {item.card}
            </li>
          ))}
        </ul>
      )}
      {visibleItems.length > 1 && (
        <div className="flex flex-col items-center gap-6 lg:hidden">
          <div aria-hidden="true" className="flex items-center gap-1.5">
            {visibleItems.map((item, index) => (
              <span
                key={item.slug}
                className={
                  index === activeSlide
                    ? "h-2 w-5 rounded-pill bg-ink"
                    : "size-2 rounded-full bg-input-border"
                }
              />
            ))}
          </div>
          <p className="text-13 font-medium text-muted-on-surface">{SWIPE_HINT}</p>
        </div>
      )}
    </>
  );
}
