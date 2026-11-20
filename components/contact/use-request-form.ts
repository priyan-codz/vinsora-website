import { useState } from "react";
import {
  EMPTY_REQUEST_FORM,
  buildRequestPayload,
  getFirstInvalidField,
  getFirstName,
  submitRequest,
  validateField,
  validateRequestForm,
  type RequestFormErrors,
  type RequestFormField,
  type RequestFormValues,
} from "@/lib/request-form";

export type RequestFormStatus = "idle" | "sending" | "success" | "error";

export type SubmitResult =
  { kind: "invalid"; field: RequestFormField } | { kind: "sent" } | { kind: "failed" };

export function useRequestForm(formId: string) {
  const [values, setValues] = useState<RequestFormValues>(EMPTY_REQUEST_FORM);
  const [errors, setErrors] = useState<RequestFormErrors>({});
  const [status, setStatus] = useState<RequestFormStatus>("idle");
  const [honeypot, setHoneypot] = useState("");
  const [firstName, setFirstName] = useState("");

  function handleChange(field: RequestFormField, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    if (errors[field]) {
      setErrors((current) => ({ ...current, [field]: validateField(field, value) }));
    }
  }

  function handleBlur(field: RequestFormField) {
    setErrors((current) => ({ ...current, [field]: validateField(field, values[field]) }));
  }

  async function handleSubmit(): Promise<SubmitResult> {
    const nextErrors = validateRequestForm(values);
    setErrors(nextErrors);
    const invalidField = getFirstInvalidField(nextErrors);
    if (invalidField) {
      return { kind: "invalid", field: invalidField };
    }
    setStatus("sending");
    const isSent = await submitRequest(formId, buildRequestPayload(values, honeypot));
    if (isSent) {
      setFirstName(getFirstName(values.name));
      setStatus("success");
      return { kind: "sent" };
    }
    setStatus("error");
    return { kind: "failed" };
  }

  function reset() {
    setValues(EMPTY_REQUEST_FORM);
    setErrors({});
    setHoneypot("");
    setFirstName("");
    setStatus("idle");
  }

  return {
    values,
    errors,
    status,
    firstName,
    honeypot,
    setHoneypot,
    handleChange,
    handleBlur,
    handleSubmit,
    reset,
  };
}
