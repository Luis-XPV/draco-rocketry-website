import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { CinematicCTA } from "@/components/media/CinematicCTA";
import { Reveal } from "@/components/Reveal";
import { heroScrollCoverContentClassName } from "@/lib/heroScrollCover";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Flight Performance",
  description:
    "Flight Performance simulates, predicts, and analyzes how DRACO's rockets will behave before launch — trajectory and apogee prediction, stability, aerodynamics and CFD, and Monte Carlo analysis.",
};

/**
 * Custom, analysis-led page for the Flight Performance division. This static
 * route overrides the generic /divisions/[slug] template (the slug is filtered
 * out of that route's generateStaticParams).
 *
 * Structure follows how the division actually works — the prediction pipeline:
 * model the vehicle → predict the trajectory → resolve the aerodynamics →
 * validate against flight. Each simulation output is presented as a numbered
 * figure plate with its own readout strip, the way it would appear in a
 * flight-test report.
 *
 * Every number shown is read directly off the simulation output in the figure
 * and labelled as PREDICTED. Per the Content Accuracy Rules in AGENTS.md,
 * predicted values are never presented as measured flight results, and none
 * are attributed to a specific vehicle unless the source says so.
 */
const IMG = "/images/divisions/flight-performance";

const heroBadges = ["Trajectory & Apogee", "Stability", "Aerodynamics & CFD", "Monte Carlo"];

/** Read directly off the OpenRocket model in `openrocket-sim.png`. */
const modelReadout = [
  { label: "Length", value: "124", unit: "in" },
  { label: "Max diameter", value: "6.17", unit: "in" },
  { label: "Mass, dry", value: "47.3", unit: "lb" },
  { label: "Mass, with motors", value: "57.8", unit: "lb" },
];

const stabilityReadout = [
  { label: "Stability margin", value: "2.35", unit: "cal", note: "11.7% of body length" },
  { label: "Centre of gravity", value: "70.731", unit: "in", note: "from the nose tip" },
  { label: "Centre of pressure", value: "85.244", unit: "in", note: "evaluated at Mach 0.300" },
];

/** Also read off the same OpenRocket output — all predicted, not measured. */
const performanceReadout = [
  { label: "Apogee", value: "4,666", unit: "ft" },
  { label: "Max velocity", value: "175", unit: "m/s", note: "Mach 0.516" },
  { label: "Max acceleration", value: "112", unit: "m/s²" },
];

const pipeline = [
  {
    step: "01",
    phase: "Model",
    title: "Build the vehicle model",
    body: "Geometry, mass properties, and motor data are assembled into a simulation model that mirrors the real vehicle as closely as the design allows.",
  },
  {
    step: "02",
    phase: "Predict",
    title: "Simulate the flight",
    body: "The model is flown in software to predict trajectory, apogee, velocity, and acceleration under expected launch-day conditions.",
  },
  {
    step: "03",
    phase: "Resolve",
    title: "Analyze the aerodynamics",
    body: "CFD resolves the airflow, pressure field, and drag around the airframe — including configurations the simpler models can't capture.",
  },
  {
    step: "04",
    phase: "Bound",
    title: "Quantify the uncertainty",
    body: "Monte Carlo runs and sensitivity studies sweep randomized conditions to bound the range of outcomes, not just the nominal case.",
  },
];

const responsibilities = [
  {
    title: "Trajectory, apogee & stability prediction",
    body: "Predicting where the vehicle goes, how high it gets, and whether it stays pointed the right way.",
  },
  {
    title: "Aerodynamic analysis & CFD",
    body: "Simulating the airflow around the rocket to understand drag, pressure distribution, and aerodynamic behaviour.",
  },
  {
    title: "Monte Carlo & sensitivity studies",
    body: "Running many randomized launch conditions to gauge the range of likely outcomes and which variables matter most.",
  },
  {
    title: "Performance modeling for design decisions",
    body: "Turning proposed design changes into predicted performance so the team can choose between them with evidence.",
  },
  {
    title: "Simulation support for Airbrakes",
    body: "Providing the simulation and aerodynamic validation the Airbrakes & Apogee Control division builds its active drag system against.",
  },
];

const tools = ["OpenRocket", "RASAero II", "RocketPy", "CFD tools", "Monte Carlo analysis", "Python"];

/** Mono readout row used under each figure — the instrument-panel motif. */
function Readout({
  items,
  className,
}: {
  items: { label: string; value: string; unit?: string; note?: string }[];
  className?: string;
}) {
  return (
    <dl className={cn("grid gap-px bg-white/10", className)}>
      {items.map((it) => (
        <div key={it.label} className="bg-ink-950 px-3 py-3 sm:px-5 sm:py-4">
          <dt className="break-words font-mono text-[9px] uppercase tracking-[0.06em] text-steel sm:text-[10px] sm:tracking-[0.18em]">
            {it.label}
          </dt>
          <dd className="mt-2 flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
            <span className="display-xl text-lg leading-none text-white sm:text-2xl lg:text-3xl">
              {it.value}
            </span>
            {it.unit && (
              <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-platinum/70 sm:text-xs sm:tracking-[0.12em]">
                {it.unit}
              </span>
            )}
          </dd>
          {it.note && (
            <p className="mt-2 text-[11px] leading-relaxed text-steel sm:text-xs">{it.note}</p>
          )}
        </div>
      ))}
    </dl>
  );
}

/**
 * A framed simulation figure. Technical imagery on a light background needs a
 * defined plate to sit on — floating it directly on the page reads as a broken
 * asset rather than a deliberate figure.
 */
function FigurePlate({
  index,
  label,
  src,
  alt,
  caption,
  aspect,
  imageClassName,
  priority = false,
}: {
  index: string;
  label: string;
  src: string;
  alt: string;
  caption: string;
  aspect: string;
  imageClassName?: string;
  priority?: boolean;
}) {
  return (
    <figure className="border border-white/10 bg-ink-900">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-300">
          Fig. {index}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-steel">
          {label}
        </span>
      </div>
      <div className={cn("relative w-full overflow-hidden bg-white", aspect)}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 1024px) 100vw, 60vw"
          priority={priority}
          className={cn("object-contain", imageClassName)}
        />
      </div>
      <figcaption className="border-t border-white/10 px-4 py-3 text-xs leading-relaxed text-steel">
        {caption}
      </figcaption>
    </figure>
  );
}

export default function FlightPerformancePage() {
  return (
    <>
      {/* ── SECTION 1 — Hero (CFD streamlines) ────────────────────────────── */}
      <PageHero
        media={{
          image: `${IMG}/cfd-streamlines.jpg`,
          alt: "CFD streamlines resolved over a DRACO airframe with the airbrakes deployed",
        }}
        // The CFD render is a bright, near-white plate. The default left-side
        // scrim alone leaves white display copy unreadable over it, so the
        // scrim is deepened across the whole frame here.
        overlayClassName="bg-ink-950/72"
        index="/ Technical Division"
        eyebrow="DRACO Division"
        title="Flight Performance"
        description="Simulating, predicting, and analyzing DRACO's rockets before they ever leave the launch rail."
        bottomFade
        scrollCover
      >
        <div className="flex flex-wrap gap-2.5">
          {heroBadges.map((badge) => (
            <span
              key={badge}
              className="border border-white/20 bg-white/[0.04] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-platinum/90 backdrop-blur-sm"
            >
              {badge}
            </span>
          ))}
        </div>
      </PageHero>

      {/* ── SECTION 2 — What we predict ───────────────────────────────────── */}
      <section className={cn("section-y", heroScrollCoverContentClassName)}>
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-20">
          <SectionHeader
            index="/ Overview"
            eyebrow="What We Predict"
            title="Flight, before there is a flight"
          />
          <Reveal delay={0.05}>
            <p className="border-l-2 border-brand-500/60 pl-6 text-lg leading-relaxed text-platinum/85 sm:text-xl">
              Flight Performance simulates, predicts, and analyzes how DRACO&apos;s rockets
              will behave before launch — so design and launch decisions are backed by
              analysis rather than assumption. This division leads all major simulation
              work across the team.
            </p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {tools.map((tool) => (
                <li
                  key={tool}
                  className="border border-white/12 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-steel"
                >
                  {tool}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ── SECTION 3 — The prediction pipeline ───────────────────────────── */}
      <section className="section-y border-t border-white/10">
        <div className="container-page">
          <SectionHeader
            index="/ Method"
            eyebrow="The Prediction Pipeline"
            title="Model → Predict → Resolve → Bound"
            description="Each stage narrows the uncertainty around how the vehicle will actually fly."
          />

          <div className="mt-14 grid gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {pipeline.map((s, i) => (
              <Reveal key={s.step} delay={Math.min(i * 0.06, 0.24)}>
                <article className="flex h-full flex-col bg-ink-950 p-6">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs tracking-[0.2em] text-brand-300">
                      {s.step}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-steel">
                      {s.phase}
                    </span>
                  </div>
                  <h3 className="mt-5 display-xl text-base text-white">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-steel">{s.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 4 — The vehicle model (wide schematic band) ───────────── */}
      <section className="section-y border-t border-white/10">
        <div className="container-page">
          <SectionHeader
            index="/ Fig. 01"
            eyebrow="The Vehicle Model"
            title="Every prediction starts with the model"
            description="Geometry, mass properties, and motor data are assembled into a simulation model of the vehicle. The model then reports the stability margin the design has to satisfy before it can fly."
          />

          <Reveal delay={0.05} className="mt-12">
            <figure className="border border-white/10 bg-ink-900">
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-300">
                  Fig. 01
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-steel">
                  OpenRocket · vehicle model
                </span>
              </div>
              {/* Very wide schematic (≈3.76:1) — given the full container width
                  so the component layout stays legible instead of shrinking. */}
              <div className="relative aspect-[2963/789] w-full overflow-hidden bg-white">
                <Image
                  src={`${IMG}/openrocket-sim.png`}
                  alt="OpenRocket model of a DRACO vehicle showing internal component layout, centre of gravity, and centre of pressure"
                  fill
                  sizes="100vw"
                  className="object-contain"
                />
              </div>
              <figcaption className="border-t border-white/10 px-4 py-3 text-xs leading-relaxed text-steel">
                The simulation model with its internal component layout, centre of gravity,
                and centre of pressure marked.
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delay={0.1} className="mt-10">
            <Readout items={modelReadout} className="grid-cols-2 lg:grid-cols-4" />
          </Reveal>

          <div className="mt-12 grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <Reveal>
              <h3 className="display-xl text-2xl text-white sm:text-3xl">
                Stability is the first gate
              </h3>
              <p className="mt-5 text-base leading-relaxed text-platinum/80">
                A rocket is stable when its centre of pressure sits behind its centre of
                gravity — the separation between them, measured in calibers, is the
                stability margin. Too little and the vehicle won&apos;t hold its heading;
                the margin is checked before anything is committed to manufacturing.
              </p>
            </Reveal>
            <Reveal delay={0.06}>
              <Readout items={stabilityReadout} className="grid-cols-3" />
              <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-steel">
                Model output · not a measured flight result
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── SECTION 5 — Trajectory + predicted performance ────────────────── */}
      <section className="section-y border-t border-white/10">
        <div className="container-page">
          <SectionHeader
            index="/ Fig. 02"
            eyebrow="Trajectory & Apogee"
            title="Where the vehicle goes"
            description="Simulated flight paths give the team an expected apogee, velocity, and drift envelope — the numbers a launch decision actually rests on."
          />

          <div className="mt-12 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-16">
            <Reveal>
              <FigurePlate
                index="02"
                label="RocketPy · 3D trajectory"
                src={`${IMG}/flight_trajectory.png`}
                alt="Simulated three-dimensional flight trajectory plotted against altitude, east, and north position"
                caption="The simulated flight path in three dimensions, with its projections onto each plane — altitude against downrange position east and north."
                aspect="aspect-[501/377]"
              />
            </Reveal>

            <Reveal delay={0.08}>
              <h3 className="display-xl text-2xl text-white sm:text-3xl">
                A prediction, with its uncertainty
              </h3>
              <p className="mt-5 text-base leading-relaxed text-platinum/80">
                A single simulation gives one answer. Real launch days vary — wind,
                temperature, motor performance, mass. Monte Carlo analysis sweeps many
                randomized conditions to produce a <em className="not-italic text-white">range</em> of
                likely outcomes, and sensitivity studies identify which variables move
                the result most.
              </p>
              <div className="mt-8">
                <Readout items={performanceReadout} className="grid-cols-3" />
                <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-steel">
                  Predicted by the Fig. 01 model · not a measured flight result
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── SECTION 6 — Aerodynamics / CFD ────────────────────────────────── */}
      <section className="section-y border-t border-white/10">
        <div className="container-page">
          <SectionHeader
            index="/ Fig. 03"
            eyebrow="Aerodynamics & CFD"
            title="Resolving the airflow"
            description="Computational fluid dynamics resolves the pressure field and wake around the airframe — including the deployed-airbrake configurations that simpler models can't capture."
          />

          <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-8">
            <Reveal>
              <FigurePlate
                index="03"
                label="CFD · pressure field"
                src={`${IMG}/cfd-airbrakes.png`}
                alt="CFD pressure field around a DRACO airframe with the airbrakes deployed, showing the low-pressure wake behind them"
                caption="Pressure field around the airframe with the airbrakes deployed. The wake trailing each brake is the drag the active control system trades for apogee."
                aspect="aspect-[987/555]"
              />
            </Reveal>
            <Reveal delay={0.08}>
              <FigurePlate
                index="04"
                label="CFD · surface streamlines"
                src={`${IMG}/cfd-streamlines.jpg`}
                alt="CFD streamlines traced over the airframe surface and around the deployed airbrakes"
                caption="Streamlines traced over the airframe. Where they separate and reattach around the brakes is what sets the drag the simulation predicts."
                aspect="aspect-[1588/893]"
              />
            </Reveal>
          </div>

          <Reveal delay={0.12} className="mt-12">
            <div className="border border-white/10 bg-ink-800 p-8 sm:p-10">
              <span className="label-violet">/ Cross-Division</span>
              <h3 className="mt-4 display-xl text-xl text-white sm:text-2xl">
                Validating the Airbrakes system
              </h3>
              <p className="mt-4 max-w-3xl text-base leading-relaxed text-platinum/80">
                Airbrakes &amp; Apogee Control develops the active drag system that
                fine-tunes apogee in flight. Flight Performance supplies the simulation
                and aerodynamic validation that system is designed against — the two
                divisions work the same problem from different ends.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── SECTION 7 — What this division owns ───────────────────────────── */}
      <section className="section-y border-t border-white/10">
        <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeader
            index="/ Scope"
            eyebrow="Core Responsibilities"
            title="What Flight Performance owns"
          />
          <div className="border-b border-white/10">
            {responsibilities.map((r, i) => (
              <Reveal key={r.title} delay={Math.min(i * 0.05, 0.25)}>
                <div className="grid grid-cols-[auto_1fr] gap-5 border-t border-white/10 py-7 sm:gap-8">
                  <span className="font-mono text-sm text-brand-300/80">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="display-xl text-lg text-white">{r.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-steel">{r.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 8 — Closing ───────────────────────────────────────────── */}
      <CinematicCTA
        media={{
          image: `${IMG}/cfd-streamlines.jpg`,
          alt: "CFD streamlines resolved over a DRACO airframe",
        }}
        eyebrow="/ Confidence Before Flight"
        title="Analysis is how we earn the launch"
        description="Flight Performance turns a design into predicted behaviour — so that by launch day, the team already knows what the vehicle should do."
        buttons={[
          {
            label: "Meet the Flight Performance Team",
            href: "/team?division=flight-performance",
            variant: "primary",
          },
          { label: "Explore Our Rockets", href: "/rockets", variant: "secondary" },
        ]}
      />
    </>
  );
}
