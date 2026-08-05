import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { CinematicCTA } from "@/components/media/CinematicCTA";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";
import { heroScrollCoverContentClassName } from "@/lib/heroScrollCover";

export const metadata: Metadata = {
  title: "Safety",
  description:
    "Safety protects the DRACO team, the rocket, and the mission through risk management, hazard analysis, written procedures, launch-readiness reviews, and independent inspection.",
};

/**
 * Custom page for the Safety division. This static route overrides the generic
 * /divisions/[slug] template (the slug is filtered out of that route's
 * generateStaticParams).
 *
 * Structured around the three places safety actually shows up — on paper
 * (procedures), on the pad (controlled operations), and in front of an outside
 * inspector — because "safety culture" is otherwise an abstraction, and the
 * team's photos happen to document exactly those three moments.
 *
 * This is a sponsor-facing page as much as a recruiting one: an organization
 * that flies high-power hardware has to demonstrate it manages risk before it
 * demonstrates anything else.
 */
const IMG = "/images/divisions/safety";

const heroBadges = ["Risk Management", "Hazard Analysis & FMEA", "Written Procedures", "Launch-Readiness Reviews"];

const layers = [
  {
    n: "01",
    eyebrow: "On paper",
    title: "Before anything is built",
    body: "Hazard analysis and FMEA — a structured review of what could fail, how badly, and what prevents it — are done while a design can still be changed cheaply. Every operating and testing procedure the team follows is written down here first.",
    src: `${IMG}/checklist-assembly.jpg`,
    alt: "A DRACO member filling out a written assembly checklist at the launch field while the team works on the purple rocket airframe beside her",
    caption: "Assembly against a written checklist, at the field",
    aspect: "aspect-[1600/1200]",
  },
  {
    n: "02",
    eyebrow: "On the pad",
    title: "When the hardware is live",
    body: "Field operations run under controlled conditions: high-visibility identification for the working crew, defined roles, and a launch-readiness review that has to pass before anything is armed. Nothing about a launch day is improvised.",
    src: `${IMG}/field-crew.jpg`,
    alt: "Three DRACO members in high-visibility safety vests standing together at the launch field",
    caption: "Field crew in high-visibility identification during launch operations",
    aspect: "aspect-[1387/1008]",
  },
  {
    n: "03",
    eyebrow: "In front of an inspector",
    title: "Verified by someone outside the team",
    body: "At competition the vehicle is presented to independent range officials, who examine the hardware and question the team about it directly. Internal confidence is not the standard — an outside reviewer signing off is.",
    src: `${IMG}/nar-inspection.jpg`,
    alt: "DRACO members presenting a rocket component to range officials during a pre-flight inspection at competition, with the team gathered around the table",
    caption: "Pre-flight inspection with range officials at competition",
    aspect: "aspect-[2400/1600]",
  },
];

const responsibilities = [
  {
    title: "Risk management & mitigation",
    body: "Identifying what can go wrong across design, testing, and operations — and deciding, in advance, what is done about it.",
  },
  {
    title: "Hazard analysis & FMEA",
    body: "A structured review of every failure mode: what fails, what it causes, and what prevents or contains it.",
  },
  {
    title: "Operating & testing procedures",
    body: "The written steps the team follows for assembly, energetics handling, testing, and launch operations.",
  },
  {
    title: "Launch-readiness reviews",
    body: "The gate a vehicle passes before it is allowed to fly. If the review does not pass, the vehicle does not launch.",
  },
  {
    title: "Safety documentation & team culture",
    body: "Keeping the record complete, and keeping raising a concern a normal thing for any member to do.",
  },
];

const tools = ["FMEA", "Hazard analysis", "Procedure development", "Risk assessment", "Safety documentation"];

export default function SafetyPage() {
  return (
    <>
      {/* ── SECTION 1 — Hero ──────────────────────────────────────────────── */}
      <PageHero
        media={{
          image: `${IMG}/field-crew.jpg`,
          alt: "DRACO members in high-visibility safety vests at the launch field",
        }}
        index="/ Communications Division"
        eyebrow="DRACO Division"
        title="Safety"
        description="Protecting the team, the rocket, and the mission through disciplined risk management."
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

      {/* ── SECTION 2 — Overview ──────────────────────────────────────────── */}
      <section className={cn("section-y", heroScrollCoverContentClassName)}>
        <div className="container-page">
          <SectionHeader
            align="center"
            index="/ Overview"
            eyebrow="Why This Division Exists"
            title="Ambitious engineering requires managed risk"
            description="DRACO builds vehicles that carry solid rocket motors, pressurized ejection systems, and stored energy in every recovery system. None of that is inherently unsafe — it is unsafe when it is undocumented, unreviewed, or improvised."
          />

          <Reveal delay={0.1} className="mt-14">
            <p className="mx-auto max-w-3xl border-l-2 border-brand-500/60 pl-6 text-lg leading-relaxed text-platinum/85">
              Safety exists so the rest of the team can be ambitious. By identifying risk
              early, writing procedures that hold up under pressure, and refusing to skip a
              review, the division makes hard engineering possible rather than merely
              permitted.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── SECTION 3 — Three layers ──────────────────────────────────────── */}
      <section className="section-y border-t border-white/10">
        <div className="container-page">
          <SectionHeader
            index="/ Practice"
            eyebrow="Three Layers"
            title="Where safety actually happens"
            description="Not a policy document — three concrete checkpoints, each one earlier and cheaper than the failure it is there to prevent."
          />

          <div className="mt-16 space-y-16 lg:space-y-24">
            {layers.map((layer, i) => (
              <Reveal key={layer.n}>
                <div className="grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-16">
                  <div className={cn(i % 2 === 1 && "lg:order-2")}>
                    <figure>
                      <div
                        className={cn(
                          "relative w-full overflow-hidden rounded-xl border border-white/10",
                          layer.aspect,
                        )}
                      >
                        <Image
                          src={layer.src}
                          alt={layer.alt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 46vw"
                          className="object-cover"
                        />
                      </div>
                      <figcaption className="mt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-steel">
                        {layer.caption}
                      </figcaption>
                    </figure>
                  </div>

                  <div className={cn(i % 2 === 1 && "lg:order-1")}>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-sm text-brand-300">{layer.n}</span>
                      <span className="h-px w-8 bg-brand-400/50" />
                      <span className="label">{layer.eyebrow}</span>
                    </div>
                    <h3 className="display-xl mt-5 text-2xl text-white sm:text-3xl">
                      {layer.title}
                    </h3>
                    <p className="mt-5 max-w-lg text-base leading-relaxed text-platinum/80">
                      {layer.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 4 — Core responsibilities ─────────────────────────────── */}
      <section className="section-y border-t border-white/10">
        <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeader
            index="/ Scope"
            eyebrow="Core Responsibilities"
            title="What Safety owns"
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

      {/* ── SECTION 5 — The division ──────────────────────────────────────── */}
      <section className="section-y border-t border-white/10">
        <div className="container-page grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
          <Reveal>
            <p className="label-violet mb-5">/ The People</p>
            <h2 className="display-xl text-3xl text-white sm:text-4xl">
              A small division with a standing veto
            </h2>
            <p className="mt-6 text-base leading-relaxed text-platinum/80">
              Safety is not the largest division on the team, and it does not need to be.
              Its authority comes from process: if a procedure has not been written, a
              hazard has not been reviewed, or a readiness check has not passed, the
              operation waits.
            </p>
            <p className="mt-5 text-base leading-relaxed text-steel">
              That only works if the whole team backs it — which is why the division&apos;s
              real product is culture, not paperwork.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <figure>
              <div className="relative aspect-[2200/1466] w-full overflow-hidden rounded-xl border border-white/10">
                <Image
                  src={`${IMG}/team-portrait.jpg`}
                  alt="Five members of the DRACO Safety division standing together on the steps of a monument on the UPRM campus"
                  fill
                  sizes="(max-width: 1024px) 100vw, 46vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-steel">
                The Safety division
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* ── SECTION 6 — Stack + impact ────────────────────────────────────── */}
      <section className="section-y">
        <div className="container-page grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeader index="/ Stack" eyebrow="Tools & Skills" title="What members work with" />
            <Reveal className="mt-8">
              <ul className="flex flex-wrap gap-2.5">
                {tools.map((tool) => (
                  <li
                    key={tool}
                    className="border border-white/12 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-platinum/85 transition-colors hover:border-brand-400/50 hover:text-white"
                  >
                    {tool}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div>
            <SectionHeader index="/ Why It Matters" eyebrow="Impact on DRACO" title="The bottom line" />
            <Reveal className="mt-8">
              <p className="border-l-2 border-brand-500/60 pl-6 text-xl leading-relaxed text-platinum/90">
                Safety is what makes ambitious engineering possible. By managing risk early
                and rigorously, the division protects people and hardware on every test and
                every launch.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── SECTION 7 — Closing ───────────────────────────────────────────── */}
      <CinematicCTA
        media={{
          image: `${IMG}/nar-inspection.jpg`,
          alt: "DRACO members presenting hardware to range officials during a pre-flight inspection",
        }}
        eyebrow="/ Join Safety"
        title="Nothing Flies Until It Is Ready"
        description="If you think in failure modes, write procedures people actually follow, and are willing to say stop in a room full of people who want to launch — this division needs you."
        buttons={[
          { label: "Meet the Safety Team", href: "/team?division=safety", variant: "primary" },
          { label: "Join the Team", href: "/join-us", variant: "secondary" },
        ]}
      />
    </>
  );
}
