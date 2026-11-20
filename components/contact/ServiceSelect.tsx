"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import {
  FIELD_ERROR_CLASSES,
  FIELD_LABEL_CLASSES,
  getErrorId,
  getFieldClasses,
} from "@/components/contact/field-styles";
import { Icon } from "@/components/ui/Icon";

type ServiceSelectProps = {
  id: string;
  label: string;
  placeholder: string;
  options: string[];
  value: string;
  error?: string;
  onChange: (value: string) => void;
  onBlur: () => void;
};

function getOptionId(id: string, index: number): string {
  return `${id}-option-${index}`;
}

function findOptionByLetter(options: string[], letter: string, startIndex: number): number {
  const target = letter.toLowerCase();
  for (let offset = 0; offset < options.length; offset += 1) {
    const index = (startIndex + offset) % options.length;
    if (options[index].toLowerCase().startsWith(target)) {
      return index;
    }
  }
  return -1;
}

function isTypeAheadKey(event: KeyboardEvent<HTMLButtonElement>): boolean {
  return event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey;
}

export function ServiceSelect({
  id,
  label,
  placeholder,
  options,
  value,
  error,
  onChange,
  onBlur,
}: ServiceSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const labelId = `${id}-label`;
  const listId = `${id}-listbox`;
  const errorId = getErrorId(id);
  const selectedIndex = options.indexOf(value);
  const lastIndex = options.length - 1;

  useEffect(() => {
    if (!isOpen) {
      return;
    }
    function handlePointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [isOpen]);

  function openList() {
    setActiveIndex(selectedIndex >= 0 ? selectedIndex : 0);
    setIsOpen(true);
  }

  function selectOption(index: number) {
    onChange(options[index]);
    setIsOpen(false);
  }

  function moveActive(step: number) {
    setActiveIndex((index) => Math.min(Math.max(index + step, 0), lastIndex));
  }

  function jumpToLetter(event: KeyboardEvent<HTMLButtonElement>, letter: string) {
    const currentIndex = isOpen ? activeIndex : selectedIndex;
    const matchIndex = findOptionByLetter(options, letter, currentIndex + 1);
    if (matchIndex === -1) {
      return;
    }
    event.preventDefault();
    setActiveIndex(matchIndex);
    setIsOpen(true);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const { key } = event;
    if (key === "ArrowDown" || key === "ArrowUp") {
      event.preventDefault();
      if (isOpen) {
        moveActive(key === "ArrowDown" ? 1 : -1);
      } else {
        openList();
      }
    } else if (key === "Enter" || key === " ") {
      event.preventDefault();
      if (isOpen) {
        selectOption(activeIndex);
      } else {
        openList();
      }
    } else if (isOpen && (key === "Home" || key === "End")) {
      event.preventDefault();
      setActiveIndex(key === "Home" ? 0 : lastIndex);
    } else if (isOpen && key === "Escape") {
      event.preventDefault();
      setIsOpen(false);
    } else if (isTypeAheadKey(event)) {
      jumpToLetter(event, key);
    }
  }

  function handleTriggerClick() {
    if (isOpen) {
      setIsOpen(false);
    } else {
      openList();
    }
  }

  function handleBlur() {
    setIsOpen(false);
    onBlur();
  }

  const fieldState = error ? "error" : isOpen ? "active" : "default";

  return (
    <div className="flex flex-col gap-2">
      <label id={labelId} htmlFor={id} className={FIELD_LABEL_CLASSES}>
        {`${label} *`}
      </label>
      <div ref={rootRef} className="relative">
        <button
          id={id}
          type="button"
          role="combobox"
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-controls={listId}
          aria-labelledby={labelId}
          aria-required="true"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          aria-activedescendant={isOpen ? getOptionId(id, activeIndex) : undefined}
          onClick={handleTriggerClick}
          onKeyDown={handleKeyDown}
          onBlur={handleBlur}
          className={`${getFieldClasses(fieldState)} flex h-13 items-center justify-between gap-3 text-left`}
        >
          <span className={`min-w-0 truncate ${value ? "text-ink" : "text-muted"}`}>
            {value || placeholder}
          </span>
          <Icon name={isOpen ? "chevron-up" : "chevron-down"} className="shrink-0 text-ink" />
        </button>
        {isOpen && (
          <ul
            id={listId}
            role="listbox"
            aria-labelledby={labelId}
            onMouseDown={(event) => event.preventDefault()}
            className="absolute top-full right-0 left-0 z-10 mt-2 rounded-input border border-border bg-white p-1.5 shadow-dropdown"
          >
            {options.map((option, index) => {
              const isSelected = index === selectedIndex;
              const isActive = index === activeIndex;
              return (
                <li
                  key={option}
                  id={getOptionId(id, index)}
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => selectOption(index)}
                  onMouseEnter={() => setActiveIndex(index)}
                  className={`flex cursor-pointer items-center justify-between gap-3 rounded-option px-3 py-3.5 text-15 leading-120 text-ink ${isActive ? "bg-surface" : ""} ${isSelected ? "font-semibold" : ""}`}
                >
                  {option}
                  {isSelected && <Icon name="tick-small" className="shrink-0" />}
                </li>
              );
            })}
          </ul>
        )}
      </div>
      {error && (
        <p id={errorId} className={FIELD_ERROR_CLASSES}>
          {error}
        </p>
      )}
    </div>
  );
}
