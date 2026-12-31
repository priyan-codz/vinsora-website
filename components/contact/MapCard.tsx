import { Icon } from "@/components/ui/Icon";
import { company, getMapAreaLabel, getMapSearchUrl } from "@/lib/company";

const OPEN_MAPS_LABEL = "Open in Google Maps";
const NEW_TAB_NOTE = "(opens in a new tab)";

export function MapCard() {
  return (
    <div className="relative h-50 w-full overflow-hidden rounded-card bg-map lg:h-auto lg:min-h-50 lg:flex-1">
      <iframe
        src={company.contact.mapEmbedUrl}
        title={`${company.name} location map`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="absolute inset-0 size-full border-0"
      />
      <div className="absolute top-3 left-3 flex flex-col gap-0.5 rounded-input bg-white px-3.5 py-2.5 lg:top-4 lg:left-4">
        <p className="text-13 leading-120 font-semibold text-ink lg:text-14">{company.name}</p>
        <p className="text-12 leading-120 text-muted lg:text-13">{getMapAreaLabel()}</p>
      </div>
      <a
        href={getMapSearchUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute right-3 bottom-3 inline-flex items-center gap-2 rounded-pill bg-ink px-3.5 py-2.5 text-12 leading-120 font-semibold text-white lg:right-4 lg:bottom-4 lg:text-13"
      >
        {OPEN_MAPS_LABEL}
        <span className="sr-only">{NEW_TAB_NOTE}</span>
        <Icon name="arrow-right" className="text-accent" />
      </a>
    </div>
  );
}
