"use client";

import { useEffect, useRef, type FormEvent } from "react";
import { FormErrorBanner, FormSuccess } from "@/components/contact/FormStatusViews";
import { ServiceSelect } from "@/components/contact/ServiceSelect";
import { TextField } from "@/components/contact/TextField";
import { useRequestForm } from "@/components/contact/use-request-form";
import { Button } from "@/components/ui/Button";
import type { RequestFormField } from "@/lib/request-form";

const FORM_TITLE_ID = "request-form-title";
const NOT_SURE_OPTION = "Not sure yet";
const SENDING_ANNOUNCEMENT = "Sending your request…";

type RequestFormProps = {
  formId: string;
  serviceTitles: string[];
  phoneDisplay: string;
};

function getFieldId(field: RequestFormField): string {
  return `request-${field}`;
}

function focusField(field: RequestFormField) {
  requestAnimationFrame(() => document.getElementById(getFieldId(field))?.focus());
}

function getSubmitLabel(status: string): string {
  if (status === "sending") {
    return "Sending…";
  }
  return status === "error" ? "Try Again" : "Send Request";
}

export function RequestForm({ formId, serviceTitles, phoneDisplay }: RequestFormProps) {
  const form = useRequestForm(formId);
  const successHeadingRef = useRef<HTMLHeadingElement>(null);
  const serviceOptions = [...serviceTitles, NOT_SURE_OPTION];
  const isSending = form.status === "sending";

  useEffect(() => {
    if (form.status === "success") {
      successHeadingRef.current?.focus();
    }
  }, [form.status]);

  async function handleFormSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSending) {
      return;
    }
    const result = await form.handleSubmit();
    if (result.kind === "invalid") {
      focusField(result.field);
    }
  }

  function handleResetClick() {
    form.reset();
    focusField("name");
  }

  function fieldProps(field: RequestFormField) {
    return {
      id: getFieldId(field),
      value: form.values[field],
      error: form.errors[field],
      onChange: (value: string) => form.handleChange(field, value),
      onBlur: () => form.handleBlur(field),
    };
  }

  return (
    <div
      data-theme="light"
      className="flex-1 rounded-card border border-border bg-white p-6 lg:rounded-card-lg lg:p-10"
    >
      {form.status === "success" ? (
        <FormSuccess
          firstName={form.firstName}
          phoneDisplay={phoneDisplay}
          headingRef={successHeadingRef}
          onReset={handleResetClick}
        />
      ) : (
        <form
          noValidate
          aria-labelledby={FORM_TITLE_ID}
          onSubmit={handleFormSubmit}
          className="flex flex-col gap-5 lg:gap-6"
        >
          <h3 id={FORM_TITLE_ID} className="text-24 font-heading text-ink lg:text-28">
            Tell us about your project
          </h3>
          <p className="text-14 text-muted lg:text-15">
            Fields marked * are required.
            <span className="hidden lg:inline"> We reply within 1 business day.</span>
          </p>
          <p role="status" aria-live="polite" className="sr-only">
            {isSending ? SENDING_ANNOUNCEMENT : ""}
          </p>
          {form.status === "error" && <FormErrorBanner phoneDisplay={phoneDisplay} />}
          <div className="grid gap-5 lg:gap-y-6 xl:grid-cols-2 xl:gap-x-4">
            <TextField
              {...fieldProps("name")}
              label="Full name"
              placeholder="Your name"
              autoComplete="name"
              isRequired
            />
            <TextField
              {...fieldProps("email")}
              label="Email"
              placeholder="you@company.com"
              type="email"
              autoComplete="email"
              isRequired
            />
            <TextField
              {...fieldProps("phone")}
              label="Phone"
              placeholder="+91 98765 43210"
              type="tel"
              autoComplete="tel"
            />
            <ServiceSelect
              {...fieldProps("service")}
              label="Service needed"
              placeholder="Choose a service"
              options={serviceOptions}
            />
            <div className="xl:col-span-2">
              <TextField
                {...fieldProps("message")}
                label="Project details"
                placeholder="Tell us about your project, goals and timeline…"
                isMultiline
                isRequired
              />
            </div>
          </div>
          <input
            type="text"
            name="_gotcha"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            value={form.honeypot}
            onChange={(event) => form.setHoneypot(event.target.value)}
            className="hidden"
          />
          <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between xl:gap-6">
            <p className="text-13 text-muted xl:max-w-privacy">
              By sending, you agree to our{" "}
              <a
                href="/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-ink underline underline-offset-2"
              >
                privacy policy
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              . We only use your details to reply to you.
            </p>
            <Button
              type="submit"
              width="fullOnMobile"
              isPending={isSending}
              className="lg:self-start xl:self-auto"
            >
              {getSubmitLabel(form.status)}
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}
