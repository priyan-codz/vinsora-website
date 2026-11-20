import { ValueCard } from "@/components/sections/about/ValueCard";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { company } from "@/lib/company";

const VALUES_LABEL = "Our values";

export function ValuesRow() {
  return (
    <div className="flex flex-col gap-6 pt-4 lg:pt-0">
      <Eyebrow>{VALUES_LABEL}</Eyebrow>
      <ul
        role="list"
        tabIndex={0}
        aria-label={VALUES_LABEL}
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 lg:mx-0 lg:grid lg:grid-cols-5 lg:gap-6 lg:overflow-visible lg:px-0"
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
