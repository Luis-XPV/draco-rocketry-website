import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { CinematicCTA } from "@/components/media/CinematicCTA";
import { Reveal } from "@/components/Reveal";
import { heroScrollCoverContentClassName } from "@/lib/heroScrollCover";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Launch Vehicle",
  description:
    "Launch Vehicle designs, manufactures, and integrates the structural systems that make DRACO rockets flight-ready — airframes, fins, motor mounts, bulkheads, and full vehicle assembly.",
};

/**
 * Custom, photo-led page for the Launch Vehicle division. This static route
 * intentionally overrides the generic /divisions/[slug] template (that slug is
 * filtered out of the dynamic generateStaticParams).
 *
 * Image rule: every photo below appears exactly once, and the motor-mount FEA
 * render is the only structural-analysis image used on this page.
 */
const IMG = "/images/divisions/launch-vehicle";

const heroBadges = ["CAD Design", "Structural Hardware", "Manufacturing & Assembly"];

const processSteps = [
  {
    step: "01",
    phase: "Design",
    title: "CAD Design",
    image: `${IMG}/cad-design.jpeg`,
    caption:
      "Vehicle components are modeled, dimensioned, and checked for integration before fabrication.",
  },
  {
    step: "02",
    phase: "Verify",
    title: "Structural Validation",
    image: `${IMG}/motor-mount-fea.jpg`,
    caption:
      "Critical structures are analyzed to understand deformation, load paths, and flight-readiness.",
  },
  {
    step: "03",
    phase: "Manufacture",
    title: "Manufacturing Preparation",
    image: `${IMG}/manufacturing-measuring.png`,
    caption:
      "Airframes are measured, marked, and prepared for accurate fit and alignment.",
  },
  {
    step: "04",
    phase: "Modify",
    title: "Airframe Modification",
    image: `${IMG}/airframe-modification.png`,
    caption:
      "Structural openings and interface features are manufactured with precision before assembly.",
  },
];

const responsibilities = [
  { title: "Airframes", body: "Primary body structure of the rocket." },
  { title: "Fins", body: "Stability surfaces integrated into the aft section." },
  { title: "Motor Mount", body: "Internal structure that supports the motor and transfers loads." },
  { title: "Bulkheads & Rings", body: "Structural supports for alignment, mounting, and load transfer." },
  { title: "Vehicle Interfaces", body: "Cutouts, holes, and mounts needed for subsystem integration." },
  { title: "Final Assembly", body: "Rocket integration, fit checks, and launch preparation support." },
];

export default function LaunchVehiclePage() {
  return (
    <>
      {/* ── SECTION 1 — Hero ──────────────────────────────────────────────── */}
      <PageHero
        media={{
          image: `${IMG}/hero.png`,
          alt: "DRACO Launch Vehicle structural hardware",
        }}
        index="/ Technical Division"
        eyebrow="DRACO Division"
        title="Launch Vehicle"
        description="Designing, manufacturing, and integrating the structural systems that make DRACO rockets flight-ready."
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

      {/* ── SECTION 2 — What We Build ─────────────────────────────────────── */}
      <section className={cn("section-y border-t border-white/10", heroScrollCoverContentClassName)}>
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-20">
          <SectionHeader
            index="/ Overview"
            eyebrow="What We Build"
            title="The rocket's physical structure"
          />
          <Reveal delay={0.05}>
            <p className="border-l-2 border-brand-500/60 pl-6 text-lg leading-relaxed text-platinum/85 sm:text-xl">
              Launch Vehicle is responsible for the rocket&apos;s physical structure —
              airframes, fins, motor mounts, bulkheads, centering rings, structural
              interfaces, and full vehicle integration.
            </p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {["Airframes", "Fins", "Motor Mounts", "Bulkheads", "Centering Rings", "Integration"].map(
                (tag) => (
                  <li
                    key={tag}
                    className="border border-white/12 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-steel"
                  >
                    {tag}
                  </li>
                ),
              )}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ── SECTION 3 — From Design to Manufacturing ──────────────────────── */}
      <section className="section-y border-t border-white/10">
        <div className="container-page">
          <SectionHeader
            index="/ Process"
            eyebrow="From Design to Manufacturing"
            title="Design → Verify → Manufacture → Modify"
          />

          <div className="mt-14 grid gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((s, i) => (
              <Reveal key={s.title} delay={Math.min(i * 0.06, 0.24)}>
                <article className="group flex h-full flex-col bg-ink-950">
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src={s.image}
                      alt={`${s.title} — Launch Vehicle`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                    />
                    <div aria-hidden className="absolute inset-0 scrim-b opacity-70" />
                    <span className="absolute left-4 top-4 font-mono text-xs tracking-[0.2em] text-brand-300">
                      {s.step}
                    </span>
                    <span className="absolute bottom-3 left-4 font-mono text-[10px] uppercase tracking-[0.18em] text-platinum/70">
                      {s.phase}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="mb-3 flex items-center gap-2">
                      <span className="h-px w-5 bg-brand-400/60" />
                      <h3 className="display-xl text-base text-white">{s.title}</h3>
                    </div>
                    <p className="text-sm leading-relaxed text-steel">{s.caption}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 4 — Rocket Assembly (large feature) ───────────────────── */}
      <section className="relative flex min-h-[80vh] items-end overflow-hidden border-t border-white/10">
        <Image
          src={`${IMG}/rocket-assembly.jpeg`}
          alt="DRACO students assembling the rocket"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div aria-hidden className="absolute inset-0 scrim-l" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 scrim-b" />

        <div className="container-page relative z-10 w-full py-16 sm:py-20">
          <Reveal>
            <p className="label-violet mb-5">/ Integration</p>
            <h2 className="display-hero max-w-2xl text-4xl text-white sm:text-5xl lg:text-6xl">
              Rocket Assembly
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-platinum/85">
              After manufacturing, Launch Vehicle supports the integration of the
              rocket&apos;s structural systems — aligning airframes, internal hardware,
              external interfaces, and launch-ready components.
            </p>
            <ul className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-8">
              {[
                "Align structural sections",
                "Integrate external hardware",
                "Prepare the vehicle for testing and launch",
              ].map((point) => (
                <li key={point} className="flex items-center gap-2.5 text-platinum/90">
                  <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-brand-400" />
                  <span className="text-sm">{point}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ── SECTION 5 — Core Responsibilities ─────────────────────────────── */}
      <section className="section-y border-t border-white/10">
        <div className="container-page">
          <SectionHeader
            index="/ Scope"
            eyebrow="Core Responsibilities"
            title="What Launch Vehicle owns"
          />

          <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Supporting image */}
            <Reveal className="lg:col-span-5">
              <div className="relative aspect-[3/4] w-full overflow-hidden border border-white/10 lg:sticky lg:top-28">
                <Image
                  src={`${IMG}/motor-mount-integration.png`}
                  alt="Motor mount integrated into the aft airframe"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
                <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 scrim-b" />
                <div className="absolute bottom-4 left-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-brand-300">
                    Core Structure
                  </p>
                  <p className="mt-1 text-sm text-platinum/85">
                    Motor mount integrated into the aft airframe
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Responsibility cards */}
            <div className="grid gap-px self-start overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-2 lg:col-span-7">
              {responsibilities.map((r, i) => (
                <Reveal key={r.title} delay={Math.min(i * 0.05, 0.25)}>
                  <div className="group h-full bg-ink-950 p-6 transition-colors hover:bg-white/[0.03]">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-xs text-brand-300/80">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="display-xl text-lg text-white">{r.title}</h3>
                    </div>
                    <p className="mt-2.5 pl-7 text-sm leading-relaxed text-steel">
                      {r.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 6 — Launch Support / Closing ──────────────────────────── */}
      <CinematicCTA
        media={{
          image: `${IMG}/launch-pad.jpg`,
          alt: "DRACO team preparing the launch pad in the field",
        }}
        eyebrow="/ Launch Support"
        title="Built by Students. Prepared for Flight."
        description="Launch Vehicle turns design requirements into physical rocket hardware through CAD, analysis, manufacturing, assembly, and field preparation."
        buttons={[
          { label: "Explore Our Rockets", href: "/rockets", variant: "primary" },
          {
            label: "Meet the Launch Vehicle Team",
            href: "/team?division=launch-vehicle",
            variant: "secondary",
          },
        ]}
      />
    </>
  );
}
