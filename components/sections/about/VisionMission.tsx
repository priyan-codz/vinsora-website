import { Eyebrow } from "@/components/ui/Eyebrow";
import { company } from "@/lib/company";

export function VisionMission() {
  const [missionLead, ...missionRest] = company.mission;

  return (
    <div className="grid gap-5 lg:grid-cols-2 lg:gap-6">
      <div className="flex flex-col gap-3.5 rounded-card bg-surface p-6 lg:gap-5 lg:rounded-card-lg lg:p-12">
        <Eyebrow tone="mutedOnSurface">Our vision</Eyebrow>
        <p className="text-18 leading-145 font-semibold tracking-heading text-ink lg:text-24 lg:leading-140">
          {company.vision}
        </p>
      </div>
      <div className="flex flex-col gap-3.5 rounded-card bg-surface p-6 lg:gap-5 lg:rounded-card-lg lg:p-12">
        <Eyebrow tone="mutedOnSurface">Our mission</Eyebrow>
        <p className="text-17 leading-145 font-semibold tracking-heading text-ink lg:text-20 lg:leading-145">
          {missionLead}
        </p>
        {missionRest.map((paragraph) => (
          <p key={paragraph} className="text-15 leading-155 text-muted-on-surface lg:text-17">
            {paragraph}
          </p>
        ))}
      </div>
    </div>
  );
}
