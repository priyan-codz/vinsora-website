"use client";

import { useCallback, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Icon } from "@/components/ui/Icon";
import { getVideoBackground } from "@/components/ui/VideoFrame";
import { MOBILE_QUERY, useMediaQuery } from "@/lib/use-media-query";
import { useModalDialog } from "@/lib/use-modal-dialog";

const COMING_SOON = "Video coming soon";

type VideoModalProps = {
  children: ReactNode;
  label: string;
  tint: string;
  src?: string;
  mobileSrc?: string;
};

export function VideoModal({ children, label, tint, src, mobileSrc }: VideoModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const isMobile = useMediaQuery(MOBILE_QUERY, false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const source = isMobile && mobileSrc ? mobileSrc : src;

  const handleClose = useCallback(() => {
    setIsOpen(false);
  }, []);

  useModalDialog({
    isOpen,
    onClose: handleClose,
    dialogRef,
    initialFocusRef: closeButtonRef,
    triggerRef,
  });

  function handleOpenClick() {
    setIsOpen(true);
  }

  function handleBackdropClick(event: MouseEvent<HTMLDivElement>) {
    if (event.target === event.currentTarget) {
      handleClose();
    }
  }

  const dialog = (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={label}
      onClick={handleBackdropClick}
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/90 px-5 py-18 lg:p-20"
    >
      <button
        ref={closeButtonRef}
        type="button"
        aria-label="Close video"
        onClick={handleClose}
        className="absolute top-3 right-5 grid size-11 place-items-center rounded-full bg-white text-ink lg:top-5 lg:right-5"
      >
        <Icon name="close" />
      </button>
      {source ? (
        <video
          src={source}
          controls
          autoPlay
          playsInline
          className="max-h-full w-full max-w-content rounded-video bg-black"
        />
      ) : (
        <div
          className="grid aspect-video w-full max-w-content place-items-center rounded-video"
          style={{ backgroundImage: getVideoBackground(tint) }}
        >
          <p className="text-20 font-extrabold text-white">{COMING_SOON}</p>
        </div>
      )}
    </div>
  );

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="dialog"
        aria-label={label}
        onClick={handleOpenClick}
        className="block w-full cursor-pointer rounded-video text-left"
      >
        {children}
      </button>
      {isOpen && createPortal(dialog, document.body)}
    </>
  );
}
