import { useEffect, type RefObject } from "react";

const FOCUSABLE_SELECTOR = "a[href], button:not([disabled]), video[controls], [tabindex='0']";

function trapFocus(event: KeyboardEvent, container: HTMLElement) {
  const focusable = container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR);
  if (focusable.length === 0) {
    event.preventDefault();
    return;
  }
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  const active = document.activeElement;
  const isOutside = !container.contains(active);

  if (event.shiftKey && (active === first || isOutside)) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && (active === last || isOutside)) {
    event.preventDefault();
    first.focus();
  }
}

function isolateDialog(dialog: HTMLElement): () => void {
  const root = document.documentElement;
  const previousOverflow = root.style.overflow;
  const background = Array.from(document.body.children).filter(
    (element) => element !== dialog && !element.hasAttribute("inert"),
  );

  root.style.overflow = "hidden";
  background.forEach((element) => element.setAttribute("inert", ""));

  return () => {
    root.style.overflow = previousOverflow;
    background.forEach((element) => element.removeAttribute("inert"));
  };
}

type ModalDialogOptions = {
  isOpen: boolean;
  onClose: () => void;
  dialogRef: RefObject<HTMLElement | null>;
  initialFocusRef: RefObject<HTMLElement | null>;
  triggerRef: RefObject<HTMLElement | null>;
};

export function useModalDialog({
  isOpen,
  onClose,
  dialogRef,
  initialFocusRef,
  triggerRef,
}: ModalDialogOptions) {
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!isOpen || !dialog) {
      return;
    }
    const trigger = triggerRef.current;
    const restoreBackground = isolateDialog(dialog);
    initialFocusRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "Tab" && dialog) {
        trapFocus(event, dialog);
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      restoreBackground();
      trigger?.focus({ preventScroll: true });
    };
  }, [isOpen, onClose, dialogRef, initialFocusRef, triggerRef]);
}
