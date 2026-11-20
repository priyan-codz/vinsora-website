import { afterEach, describe, expect, it, vi } from "vitest";
import {
  EMAIL_MESSAGE,
  EMPTY_REQUEST_FORM,
  REQUIRED_MESSAGE,
  buildRequestPayload,
  getFirstInvalidField,
  getFirstName,
  submitRequest,
  validateField,
  validateRequestForm,
} from "@/lib/request-form";

const VALID_FORM = {
  name: "  Jane Smith ",
  email: "jane@company.com",
  phone: "",
  service: "Website Design & Development",
  message: "We need a new site.",
};

describe("validateField", () => {
  it("requires name, service and message", () => {
    expect(validateField("name", "  ")).toBe(REQUIRED_MESSAGE);
    expect(validateField("service", "")).toBe(REQUIRED_MESSAGE);
    expect(validateField("message", "")).toBe(REQUIRED_MESSAGE);
  });

  it("treats phone as optional", () => {
    expect(validateField("phone", "")).toBeUndefined();
  });

  it("uses the email message for empty or invalid emails", () => {
    expect(validateField("email", "")).toBe(EMAIL_MESSAGE);
    expect(validateField("email", "jane@company")).toBe(EMAIL_MESSAGE);
    expect(validateField("email", "jane@company.com")).toBeUndefined();
  });
});

describe("validateRequestForm", () => {
  it("returns every error for an empty form, first invalid field is name", () => {
    const errors = validateRequestForm(EMPTY_REQUEST_FORM);
    expect(errors).toEqual({
      name: REQUIRED_MESSAGE,
      email: EMAIL_MESSAGE,
      service: REQUIRED_MESSAGE,
      message: REQUIRED_MESSAGE,
    });
    expect(getFirstInvalidField(errors)).toBe("name");
  });

  it("returns no errors for a valid form", () => {
    expect(validateRequestForm(VALID_FORM)).toEqual({});
  });
});

describe("payload helpers", () => {
  it("gets the first name", () => {
    expect(getFirstName("  Jane   Smith ")).toBe("Jane");
  });

  it("builds the Formspree payload with subject and honeypot", () => {
    expect(buildRequestPayload(VALID_FORM, "")).toEqual({
      name: "Jane Smith",
      email: "jane@company.com",
      phone: "",
      service: "Website Design & Development",
      message: "We need a new site.",
      _subject: "New request: Website Design & Development — Jane Smith",
      _gotcha: "",
    });
  });
});

describe("submitRequest", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("does not call Formspree when the form ID is missing", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    await expect(submitRequest("", buildRequestPayload(VALID_FORM, ""))).resolves.toBe(false);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("posts JSON with Accept application/json", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response("{}", { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
    await expect(submitRequest("abc123", buildRequestPayload(VALID_FORM, ""))).resolves.toBe(true);
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://formspree.io/f/abc123");
    expect(init.method).toBe("POST");
    expect(init.headers).toMatchObject({ Accept: "application/json" });
    expect(JSON.parse(init.body)._subject).toBe(
      "New request: Website Design & Development — Jane Smith",
    );
  });

  it("returns false on an error status or a network failure", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("{}", { status: 422 })));
    await expect(submitRequest("abc123", buildRequestPayload(VALID_FORM, ""))).resolves.toBe(false);
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("offline")));
    await expect(submitRequest("abc123", buildRequestPayload(VALID_FORM, ""))).resolves.toBe(false);
  });
});
