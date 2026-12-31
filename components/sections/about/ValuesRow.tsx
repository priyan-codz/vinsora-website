import { ValueCard } from "@/components/sections/about/ValueCard";
import { company } from "@/lib/company";

const VALUES_LABEL = "Our values";

export function ValuesRow() {
  return (
    <div className="flex flex-col gap-6 pt-4 lg:grid lg:grid-cols-3 lg:pt-0">
      <h3 className="text-26 font-heading text-ink lg:text-32">{VALUES_LABEL}</h3>
      <ul
        role="list"
        tabIndex={0}
        aria-label={VALUES_LABEL}
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 lg:contents"
      >
        {company.values.map((value) => (
          <li key={value.title} className="w-55 shrink-0 snap-start lg:w-auto">
            <ValueCard value={value} />
          </li>
        ))}
      </ul>
    </div>
  );
}
