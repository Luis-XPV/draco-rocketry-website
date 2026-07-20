import { Reveal } from "@/components/Reveal";
import type { Rocket } from "@/data/rockets";

const PENDING = "Data pending";

/**
 * Polished, MASA-inspired vehicle data card.
 * Renders a clean grid of stats; placeholders for missing values.
 */
export function VehicleOverview({ rocket }: { rocket: Rocket }) {
  const stats: { label: string; value?: string }[] = [
    { label: "Year", value: rocket.year },
    { label: "Status", value: rocket.status },
    { label: "Target Apogee", value: rocket.targetApogee },
    { label: "Achieved Apogee", value: rocket.achievedApogee },
    { label: "Dimensions", value: rocket.dimensions },
    { label: "Mass", value: rocket.weight },
    { label: "Motor", value: rocket.motor },
    { label: "Competition", value: rocket.competitionLocation },
  ];

  return (
    <section className="section-y border-t border-white/10">
      <div className="container-page">
        <Reveal>
          <p className="label-violet">Vehicle Overview</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-5 display-hero text-3xl text-white sm:text-4xl lg:text-5xl">
            Vehicle data sheet
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <dl className="mt-12 grid grid-cols-2 gap-px border border-white/10 bg-white/10 md:grid-cols-4">
            {stats.map((s) => {
              const pending = !s.value;
              return (
                <div key={s.label} className="bg-ink-950 px-5 py-7 sm:px-6 sm:py-9">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-steel">
                    {s.label}
                  </dt>
                  <dd
                    className={
                      pending
                        ? "mt-2.5 font-mono text-sm text-steel/50"
                        : "mt-2.5 display-xl text-base text-white sm:text-lg"
                    }
                  >
                    {s.value ?? PENDING}
                  </dd>
                </div>
              );
            })}
          </dl>
        </Reveal>

        {(rocket.payload || rocket.recovery) && (
          <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:gap-16">
            {rocket.payload && (
              <Reveal>
                <h3 className="label mb-3">Payload</h3>
                <p className="border-l-2 border-brand-500/60 pl-5 text-base leading-relaxed text-platinum/85">
                  {rocket.payload}
                </p>
              </Reveal>
            )}
            {rocket.recovery && (
              <Reveal delay={0.06}>
                <h3 className="label mb-3">Recovery</h3>
                <p className="border-l-2 border-white/15 pl-5 text-base leading-relaxed text-platinum/85">
                  {rocket.recovery}
                </p>
              </Reveal>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
