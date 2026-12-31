"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import type { NavLink } from "@/lib/navigation";
import { DESKTOP_QUERY } from "@/lib/use-media-query";
import { useModalDialog } from "@/lib/use-modal-dialog";

const MENU_ID = "mobile-menu";

type MobileMenuProps = {
  navLinks: NavLink[];
  contactHref: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsAppHref: string | null;
  locationLabel: string;
};

export function MobileMenu({
  navLinks,
  contactHref,
  phoneDisplay,
  phoneHref,
  whatsAppHref,
  locationLabel,
}: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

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

  useEffect(() => {
    if (!isOpen) {
      return;
    }
    const desktopQuery = window.matchMedia(DESKTOP_QUERY);

    function handleDesktopChange(event: MediaQueryListEvent) {
      if (event.matches) {
        setIsOpen(false);
      }
    }

    desktopQuery.addEventListener("change", handleDesktopChange);
    return () => desktopQuery.removeEventListener("change", handleDesktopChange);
  }, [isOpen]);

  function handleOpenClick() {
    setIsOpen(true);
  }

  const dialog = (
    <div
      ref={dialogRef}
      id={MENU_ID}
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-ink lg:hidden"
    >
      <div className="flex items-center justify-between border-b border-dark-3 px-5 py-3">
        <Logo />
        <button
          ref={closeButtonRef}
          type="button"
          aria-label="Close menu"
          onClick={handleClose}
          className="grid size-11 place-items-center rounded-full border border-line-dark text-white"
        >
          <Icon name="close" />
        </button>
      </div>
      <nav aria-label="Mobile" className="px-5 py-4">
        <ul>
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={handleClose}
                className="flex items-center justify-between border-b border-dark-3 py-5 text-28 font-extrabold text-white"
              >
                {link.label}
                <Icon name="arrow-right" className="text-accent" />
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="flex flex-col gap-3 px-5 pt-6 pb-8">
        <Button href={contactHref} width="full" onClick={handleClose}>
          Start a Project
        </Button>
        <Button href={phoneHref} variant="onDark" width="full" onClick={handleClose}>
          {`Call ${phoneDisplay}`}
        </Button>
        {whatsAppHref && (
          <Button
            href={whatsAppHref}
            isExternal
            variant="onDark"
            width="full"
            onClick={handleClose}
          >
            WhatsApp us
            <span className="sr-only"> (opens in a new tab)</span>
          </Button>
        )}
        <p className="text-15 font-medium text-muted-dark">{locationLabel}</p>
      </div>
    </div>
  );

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-label="Open menu"
        aria-expanded={isOpen}
        aria-controls={MENU_ID}
        onClick={handleOpenClick}
        className="grid size-11 place-items-center rounded-full border border-line-dark text-white"
      >
        <Icon name="menu" />
      </button>
      {isOpen && createPortal(dialog, document.body)}
    </>
  );
}
