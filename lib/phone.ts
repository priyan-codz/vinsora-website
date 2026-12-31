import { company } from "@/lib/company";

const PHONE_PLACEHOLDER_DISPLAY = "+91 XXXXX XXXXX";

function isPlaceholder(value: string): boolean {
  return value.trim() === "" || value.includes("<");
}

export function isPhonePlaceholder(): boolean {
  return isPlaceholder(company.contact.phone);
}

export function getPhoneDisplay(): string {
  return isPhonePlaceholder() ? PHONE_PLACEHOLDER_DISPLAY : company.contact.phone;
}

export function getPhoneHref(contactHref = "#contact"): string {
  if (isPhonePlaceholder()) {
    return contactHref;
  }
  if (isPlaceholder(company.contact.phoneLink)) {
    return `tel:${company.contact.phone.replace(/[^\d+]/g, "")}`;
  }
  return company.contact.phoneLink;
}

export function getWhatsAppHref(): string | null {
  const digits = company.contact.whatsapp.replace(/\D/g, "");
  if (digits === "") {
    return null;
  }
  const message = `Hi ${company.name}, I'd like to talk about a project.`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
