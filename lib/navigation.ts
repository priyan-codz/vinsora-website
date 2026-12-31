export type NavLink = {
  label: string;
  href: string;
};

const SECTION_LINKS = [
  { label: "Projects", id: "projects" },
  { label: "About", id: "about" },
  { label: "Services", id: "services" },
  { label: "Contact", id: "contact" },
] as const;

export function getNavLinks(anchorBase = ""): NavLink[] {
  return SECTION_LINKS.map(({ label, id }) => ({ label, href: `${anchorBase}#${id}` }));
}

export function getSectionHref(id: string, anchorBase = ""): string {
  return `${anchorBase}#${id}`;
}
