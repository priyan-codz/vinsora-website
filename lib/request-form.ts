export type RequestFormValues = {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
};

export type RequestFormField = keyof RequestFormValues;

export type RequestFormErrors = Partial<Record<RequestFormField, string>>;

export type RequestPayload = RequestFormValues & {
  _subject: string;
  _gotcha: string;
};

export const EMPTY_REQUEST_FORM: RequestFormValues = {
  name: "",
  email: "",
  phone: "",
  service: "",
  message: "",
};

export const REQUIRED_MESSAGE = "Please fill in this field.";
export const EMAIL_MESSAGE = "Please enter a valid email address.";
export const REQUEST_FIELD_ORDER: RequestFormField[] = [
  "name",
  "email",
  "phone",
  "service",
  "message",
];

const REQUIRED_FIELDS: ReadonlySet<RequestFormField> = new Set([
  "name",
  "email",
  "service",
  "message",
]);
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const REQUEST_TIMEOUT_MS = 15000;

export function validateField(field: RequestFormField, value: string): string | undefined {
  const trimmed = value.trim();
  if (field === "email") {
    return EMAIL_PATTERN.test(trimmed) ? undefined : EMAIL_MESSAGE;
  }
  if (REQUIRED_FIELDS.has(field) && trimmed === "") {
    return REQUIRED_MESSAGE;
  }
  return undefined;
}

export function validateRequestForm(values: RequestFormValues): RequestFormErrors {
  const errors: RequestFormErrors = {};
  for (const field of REQUEST_FIELD_ORDER) {
    const error = validateField(field, values[field]);
    if (error) {
      errors[field] = error;
    }
  }
  return errors;
}

export function getFirstInvalidField(errors: RequestFormErrors): RequestFormField | undefined {
  return REQUEST_FIELD_ORDER.find((field) => errors[field] !== undefined);
}

export function getFirstName(name: string): string {
  return name.trim().split(/\s+/)[0] ?? "";
}

export function buildRequestPayload(values: RequestFormValues, honeypot: string): RequestPayload {
  const trimmed: RequestFormValues = {
    name: values.name.trim(),
    email: values.email.trim(),
    phone: values.phone.trim(),
    service: values.service,
    message: values.message.trim(),
  };
  return {
    ...trimmed,
    _subject: `New request: ${trimmed.service} — ${trimmed.name}`,
    _gotcha: honeypot,
  };
}

export function getFormspreeEndpoint(formId: string): string {
  return `https://formspree.io/f/${formId}`;
}

function warnInDevelopment(message: string, detail?: unknown) {
  if (process.env.NODE_ENV === "development") {
    console.warn(message, detail ?? "");
  }
}

export async function submitRequest(formId: string, payload: RequestPayload): Promise<boolean> {
  if (formId.trim() === "") {
    warnInDevelopment(
      "NEXT_PUBLIC_FORMSPREE_ID is not set. Add it to .env.local to send form submissions.",
    );
    return false;
  }
  try {
    const response = await fetch(getFormspreeEndpoint(formId), {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
    if (!response.ok) {
      warnInDevelopment(`Formspree responded with status ${response.status}.`);
    }
    return response.ok;
  } catch (error) {
    warnInDevelopment("The request to Formspree failed.", error);
    return false;
  }
}
