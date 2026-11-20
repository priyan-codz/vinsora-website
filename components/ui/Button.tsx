import Link from "next/link";
import type { MouseEventHandler, ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";

export type ButtonVariant = "primary" | "secondary" | "onDark";
export type ButtonWidth = "auto" | "full" | "fullOnMobile";

const BASE_CLASSES =
  "inline-flex h-11 shrink-0 items-center gap-3.5 rounded-pill py-1.5 pr-1.5 pl-5.5 text-16 leading-120 font-semibold whitespace-nowrap transition-colors disabled:cursor-not-allowed disabled:opacity-60";

const PENDING_CLASSES = "cursor-not-allowed opacity-60";

const VARIANT_CLASSES: Record<ButtonVariant, { root: string; hover: string; badge: string }> = {
  primary: {
    root: "bg-accent text-ink",
    hover: "hover:bg-accent-hover",
    badge: "bg-ink text-accent",
  },
  secondary: {
    root: "my-[1.5px] text-ink ring-[1.5px] ring-ink",
    hover: "",
    badge: "bg-ink text-white",
  },
  onDark: {
    root: "my-[1.5px] text-white ring-[1.5px] ring-white",
    hover: "",
    badge: "bg-accent text-ink",
  },
};

const WIDTH_CLASSES: Record<ButtonWidth, string> = {
  auto: "",
  full: "w-full justify-between",
  fullOnMobile: "w-full justify-between lg:w-auto lg:justify-start",
};

const OUTLINED_WIDTH_CLASSES: Record<ButtonWidth, string> = {
  auto: "",
  full: "mx-[1.5px] w-[calc(100%-3px)] justify-between",
  fullOnMobile: "mx-[1.5px] w-[calc(100%-3px)] justify-between lg:mx-0 lg:w-auto lg:justify-start",
};

type CommonProps = {
  children: ReactNode;
  variant?: ButtonVariant;
  width?: ButtonWidth;
  className?: string;
};

type LinkButtonProps = CommonProps & {
  href: string;
  isExternal?: boolean;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
};

type ActionButtonProps = CommonProps & {
  href?: undefined;
  type?: "button" | "submit";
  disabled?: boolean;
  isPending?: boolean;
  onClick?: MouseEventHandler<HTMLButtonElement>;
};

export type ButtonProps = LinkButtonProps | ActionButtonProps;

function ButtonContent({
  children,
  badgeClassName,
}: {
  children: ReactNode;
  badgeClassName: string;
}) {
  return (
    <>
      <span>{children}</span>
      <span className={`grid size-8 shrink-0 place-items-center rounded-full ${badgeClassName}`}>
        <Icon name="arrow-right" />
      </span>
    </>
  );
}

export function Button(props: ButtonProps) {
  const { children, variant = "primary", width = "auto", className = "" } = props;
  const styles = VARIANT_CLASSES[variant];
  const widthClasses = (variant === "primary" ? WIDTH_CLASSES : OUTLINED_WIDTH_CLASSES)[width];
  const isPending = props.href === undefined && props.isPending === true;
  const stateClasses = isPending ? PENDING_CLASSES : styles.hover;
  const classes =
    `${BASE_CLASSES} ${styles.root} ${stateClasses} ${widthClasses} ${className}`.trim();
  const content = <ButtonContent badgeClassName={styles.badge}>{children}</ButtonContent>;

  if (props.href === undefined) {
    return (
      <button
        type={props.type ?? "button"}
        disabled={props.disabled}
        aria-disabled={isPending ? true : undefined}
        onClick={props.onClick}
        className={classes}
      >
        {content}
      </button>
    );
  }

  if (props.isExternal) {
    return (
      <a
        href={props.href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={props.onClick}
        className={classes}
      >
        {content}
      </a>
    );
  }

  if (props.href.startsWith("/")) {
    return (
      <Link href={props.href} onClick={props.onClick} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <a href={props.href} onClick={props.onClick} className={classes}>
      {content}
    </a>
  );
}
