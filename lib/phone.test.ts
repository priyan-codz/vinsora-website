import { afterEach, describe, expect, it, vi } from "vitest";

async function loadPhoneWith(phone: string, phoneLink: string, whatsapp = "") {
  vi.resetModules();
  vi.doMock("@/lib/company", () => ({
    company: { name: "VINSORA", contact: { phone, phoneLink, whatsapp } },
  }));
  return import("@/lib/phone");
}

describe("phone helper", () => {
  afterEach(() => {
    vi.doUnmock("@/lib/company");
    vi.resetModules();
  });

  it("shows the placeholder and links to the contact section while the number is missing", async () => {
    const phone = await loadPhoneWith("<ADD NUMBER>", "tel:<ADD NUMBER>");
    expect(phone.isPhonePlaceholder()).toBe(true);
    expect(phone.getPhoneDisplay()).toBe("+91 XXXXX XXXXX");
    expect(phone.getPhoneHref()).toBe("#contact");
    expect(phone.getPhoneHref("/#contact")).toBe("/#contact");
  });

  it("builds a tel: link from the number when phoneLink is still a placeholder", async () => {
    const phone = await loadPhoneWith("+91 98765 43210", "tel:<ADD NUMBER>");
    expect(phone.isPhonePlaceholder()).toBe(false);
    expect(phone.getPhoneDisplay()).toBe("+91 98765 43210");
    expect(phone.getPhoneHref()).toBe("tel:+919876543210");
  });

  it("uses phoneLink when it is set", async () => {
    const phone = await loadPhoneWith("+91 98765 43210", "tel:+919876543210");
    expect(phone.getPhoneHref("/#contact")).toBe("tel:+919876543210");
  });

  it("builds a WhatsApp link with a ready-made message", async () => {
    const phone = await loadPhoneWith("", "", "+91 98765 43210");
    const url = new URL(phone.getWhatsAppHref() ?? "");
    expect(url.origin + url.pathname).toBe("https://wa.me/919876543210");
    expect(url.searchParams.get("text")).toBe("Hi VINSORA, I'd like to talk about a project.");
  });

  it("returns no WhatsApp link when the number is empty", async () => {
    const phone = await loadPhoneWith("", "");
    expect(phone.getWhatsAppHref()).toBeNull();
  });
});
