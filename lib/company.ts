import companyJson from "@/config/company.json";

export type CompanyValue = {
  title: string;
  text: string;
  icon: string;
};

export type CompanyService = {
  slug: string;
  title: string;
  description: string;
  icon: string;
};

export type ParentCompany = {
  name: string;
  shortName: string;
  url: string;
  endorsement: string;
  title: string;
  text: string;
  product: {
    slug: string;
    title: string;
    text: string;
  };
};

export type Company = {
  name: string;
  logoText: string;
  tagline: string;
  parent: ParentCompany;
  location: {
    city: string;
    region: string;
    short: string;
  };
  seo: {
    title: string;
    description: string;
  };
  contact: {
    phone: string;
    phoneLink: string;
    whatsapp: string;
    ownerEmail: string;
    address: {
      lines: string[];
      full: string;
    };
    mapEmbedUrl: string;
    socials: {
      linkedin: string;
    };
  };
  about: string[];
  vision: string;
  mission: string[];
  values: CompanyValue[];
  services: CompanyService[];
};

export const company: Company = companyJson;

export function getMapAreaLabel(): string {
  const area = company.contact.address.lines[1]?.split(",").pop()?.trim();
  return area ? `${area}, ${company.location.city}` : company.location.city;
}

export function getMapSearchUrl(): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.contact.address.full)}`;
}
