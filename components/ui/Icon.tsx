type IconDefinition = {
  width: number;
  height: number;
  path: string;
  strokeWidth?: number;
};

const ICONS = {
  "arrow-right": { width: 14, height: 14, strokeWidth: 2, path: "M1 7L13 7M8 2L13 7L8 12" },
  "arrow-left": { width: 14, height: 14, strokeWidth: 2, path: "M13 7L1 7M6 2L1 7L6 12" },
  "chevron-down": { width: 12, height: 7, strokeWidth: 2, path: "M1 1L6 6L11 1" },
  "chevron-up": { width: 12, height: 7, strokeWidth: 2, path: "M1 6L6 1L11 6" },
  "tick-small": { width: 12, height: 10, strokeWidth: 2, path: "M1 5L4.5 8.5L11 1" },
  "tick-success": { width: 24, height: 17, strokeWidth: 3, path: "M1 9L8 16L23 1" },
  close: { width: 14, height: 14, strokeWidth: 2, path: "M1 1L13 13M13 1L1 13" },
  menu: { width: 24, height: 24, strokeWidth: 1.75, path: "M4 7L20 7M4 12L20 12M4 17L20 17" },
  play: { width: 14, height: 16, path: "M0 0L14 8L0 16Z" },
  phone: {
    width: 22,
    height: 22,
    path: "M5 2L9 2L11 7L8.5 8.5C9.5 10.5 11.5 12.5 13.5 13.5L15 11L20 13L20 17C20 18.5 18.5 20 17 20C9 19.5 2.5 13 2 5C2 3.5 3.5 2 5 2Z",
  },
  pin: {
    width: 24,
    height: 24,
    strokeWidth: 1.75,
    path: "M12 21C12 21 5 14.5 5 9.5C5 5.5 8 3 12 3C16 3 19 5.5 19 9.5C19 14.5 12 21 12 21Z",
  },
  "svc-websites": {
    width: 24,
    height: 24,
    strokeWidth: 1.75,
    path: "M12 3C7 3 3 7 3 12C3 17 7 21 12 21C17 21 21 17 21 12C21 7 17 3 12 3ZM3 12L21 12M12 3C9.5 6 9.5 18 12 21M12 3C14.5 6 14.5 18 12 21",
  },
  "svc-custom-software": {
    width: 24,
    height: 24,
    strokeWidth: 1.75,
    path: "M8 7L3 12L8 17M16 7L21 12L16 17M14 4L10 20",
  },
  "svc-automation": {
    width: 24,
    height: 24,
    strokeWidth: 1.75,
    path: "M13 2L4 14L12 14L11 22L20 10L12 10Z",
  },
  "svc-desktop-apps": {
    width: 24,
    height: 24,
    strokeWidth: 1.75,
    path: "M3 4L21 4L21 16L3 16ZM8 20L16 20M12 16L12 20",
  },
  "svc-web-apps": {
    width: 24,
    height: 24,
    strokeWidth: 1.75,
    path: "M3 3L10 3L10 12L3 12ZM14 3L21 3L21 8L14 8ZM14 12L21 12L21 21L14 21ZM3 16L10 16L10 21L3 21Z",
  },
  "svc-ui-ux": {
    width: 24,
    height: 24,
    strokeWidth: 1.75,
    path: "M12 19L19 12L22 15L15 22ZM18 13L16.5 5.5L2 2L5.5 16.5L13 18ZM2 2L9.6 9.6",
  },
  "svc-maintenance": {
    width: 24,
    height: 24,
    strokeWidth: 1.75,
    path: "M14.7 6.3C14.3 6.7 14.3 7.3 14.7 7.7L16.3 9.3C16.7 9.7 17.3 9.7 17.7 9.3L21.5 5.5C22.5 8.5 21 12 18 13C16.5 13.5 15 13.3 13.7 12.7L6.5 19.9C5.7 20.7 4.3 20.7 3.5 19.9C2.7 19.1 2.7 17.7 3.5 16.9L10.7 9.7C10 8.4 9.8 6.9 10.4 5.4C11.4 2.4 14.9 0.9 17.9 1.9Z",
  },
  "val-innovation": {
    width: 24,
    height: 24,
    strokeWidth: 1.75,
    path: "M9 18L15 18M10 22L14 22M12 2C8 2 5 5 5 9C5 11.5 6.5 13.5 8 14.5L8 16L16 16L16 14.5C17.5 13.5 19 11.5 19 9C19 5 16 2 12 2Z",
  },
  "val-integrity": {
    width: 24,
    height: 24,
    strokeWidth: 1.75,
    path: "M12 2L20 5L20 11C20 16 16.5 20 12 22C7.5 20 4 16 4 11L4 5ZM8.5 12L11 14.5L15.5 9.5",
  },
  "val-quality": {
    width: 24,
    height: 24,
    strokeWidth: 1.75,
    path: "M12 2L15 8.5L22 9.3L17 14L18.2 21L12 17.6L5.8 21L7 14L2 9.3L9 8.5Z",
  },
  "val-collaboration": {
    width: 24,
    height: 24,
    strokeWidth: 1.75,
    path: "M9 11C11.2 11 13 9.2 13 7C13 4.8 11.2 3 9 3C6.8 3 5 4.8 5 7C5 9.2 6.8 11 9 11ZM2 21C2 17 5 14 9 14C13 14 16 17 16 21M16 3.5C17.8 4 19 5.4 19 7C19 8.6 17.8 10 16 10.5M18 14.5C20.5 15.3 22 17.8 22 21",
  },
  "val-learning": {
    width: 24,
    height: 24,
    strokeWidth: 1.75,
    path: "M2 9L12 4L22 9L12 14ZM6 11L6 16C6 16 8.5 19 12 19C15.5 19 18 16 18 16L18 11M22 9L22 15",
  },
} satisfies Record<string, IconDefinition>;

export type IconName = keyof typeof ICONS;

const CONFIG_ICON_NAMES: Record<string, IconName> = {
  globe: "svc-websites",
  code: "svc-custom-software",
  zap: "svc-automation",
  monitor: "svc-desktop-apps",
  "layout-dashboard": "svc-web-apps",
  "pen-tool": "svc-ui-ux",
  wrench: "svc-maintenance",
  lightbulb: "val-innovation",
  "shield-check": "val-integrity",
  "badge-check": "val-quality",
  users: "val-collaboration",
  "graduation-cap": "val-learning",
};

export function getConfigIconName(configIcon: string): IconName | undefined {
  return CONFIG_ICON_NAMES[configIcon];
}

type IconProps = {
  name: IconName;
  size?: number;
  className?: string;
};

export function Icon({ name, size, className }: IconProps) {
  const icon: IconDefinition = ICONS[name];
  const width = size ?? icon.width;
  const height = (width * icon.height) / icon.width;
  const isStroke = icon.strokeWidth !== undefined;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${icon.width} ${icon.height}`}
      fill={isStroke ? "none" : "currentColor"}
      stroke={isStroke ? "currentColor" : undefined}
      strokeWidth={icon.strokeWidth}
      strokeLinecap={isStroke ? "round" : undefined}
      strokeLinejoin={isStroke ? "round" : undefined}
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d={icon.path} />
    </svg>
  );
}
