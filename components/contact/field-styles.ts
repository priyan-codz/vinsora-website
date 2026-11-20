export const FIELD_LABEL_CLASSES = "text-14 leading-120 font-semibold text-ink";
export const FIELD_ERROR_CLASSES = "text-13 font-medium text-error";

const FIELD_BASE_CLASSES =
  "w-full rounded-input border bg-white px-4 text-16 text-ink placeholder:text-muted focus-visible:outline-none";
const FIELD_DEFAULT_CLASSES =
  "border-input-border focus:border-ink focus:ring-1 focus:ring-ink focus:ring-inset";

export type FieldState = "default" | "active" | "error";

const FIELD_STATE_CLASSES: Record<FieldState, string> = {
  default: FIELD_DEFAULT_CLASSES,
  active: "border-ink ring-1 ring-ink ring-inset",
  error: "border-error ring-1 ring-error ring-inset",
};

export function getFieldClasses(state: FieldState): string {
  return `${FIELD_BASE_CLASSES} ${FIELD_STATE_CLASSES[state]}`;
}

export function getErrorId(fieldId: string): string {
  return `${fieldId}-error`;
}
