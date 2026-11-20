import { Icon } from "@/components/ui/Icon";
import { LinkedInBadge } from "@/components/ui/LinkedInBadge";
import { company } from "@/lib/company";

const NEW_TAB_NOTE = "(opens in a new tab)";

export function AddressRow() {
  return (
    <div className="flex items-start gap-3.5">
      <span
        aria-hidden="true"
        className="grid size-10 shrink-0 place-items-center rounded-full bg-dark-3 text-white"
      >
        <Icon name="pin" />
      </span>
      <div className="flex flex-col">
        <p className="text-13 font-medium text-muted-dark">Address</p>
        <address className="text-15 leading-145 font-semibold text-white not-italic lg:text-16 lg:leading-145">
          {company.contact.address.lines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </address>
      </div>
    </div>
  );
}

export function LinkedInRow() {
  return (
    <a
      href={company.contact.socials.linkedin}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-3.5 self-start"
    >
      <LinkedInBadge />
      <span className="flex flex-col">
        <span className="text-13 font-medium text-muted-dark">LinkedIn</span>
        <span className="text-16 font-semibold text-white">Connect with us</span>
        <span className="sr-only">{NEW_TAB_NOTE}</span>
      </span>
    </a>
  );
}
