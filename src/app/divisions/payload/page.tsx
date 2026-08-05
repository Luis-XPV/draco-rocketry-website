import type { Metadata } from "next";
import Image from "next/image";
import { LoopVideo } from "@/components/media/LoopVideo";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { CinematicCTA } from "@/components/media/CinematicCTA";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";
import { heroScrollCoverContentClassName } from "@/lib/heroScrollCover";

export const metadata: Metadata = {
  title: "Payload",
  description:
    "Payload builds the mission system that gives each DRACO rocket a purpose beyond flight — electronics, embedded software, mechanical design, and testing, rebuilt from scratch for every competition cycle.",
};

/**
 * Custom page for the Payload division. This static route overrides the generic
 * /divisions/[slug] template (the slug is filtered out of that route's
 * generateStaticParams).
 *
 * The organizing idea is CHRONOLOGY, because that is what Payload's media
 * actually documents: seven competition cycles, each with a different mission
 * objective and therefore a completely different machine. No other division has
 * a record like that, and a year-rail archive is the only layout that lets the
 * progression read at a glance. Listed newest first (the current rover leads,
 * the 2019–20 hexapod closes it out) — `missions` carries an explicit
 * `cycleNumber` per entry so the "Cycle NN" label stays tied to true
 * chronological position rather than wherever an entry happens to render.
 *
 * Titles describe what each artifact IS. Where a mission's formal name isn't
 * documented in the reports, the entry says what the hardware does instead of
 * inventing one (see Content Accuracy Rules in AGENTS.md).
 */
const IMG = "/images/divisions/payload";
const VID = "/videos/divisions";

const heroBadges = ["Electronics & Sensors", "Embedded Software", "Mechanical Integration", "Mission Testing"];

type Mission = {
  cycle: string;
  /** True chronological position (1 = earliest), independent of display
   *  order — the archive lists newest first, but "Cycle 07" must still mean
   *  the team's 7th cycle, not whichever entry happens to render first. */
  cycleNumber: number;
  kind: "photo" | "render";
  title: string;
  body: string;
  src: string;
  alt: string;
  /** Intrinsic ratio, so nothing is ever cropped or stretched. */
  aspect: string;
};

/** Newest first — the order the archive renders in. `cycleNumber` (not
 *  array position) drives the "Cycle NN" label, so it stays historically
 *  accurate regardless of display order. */
const missions: Mission[] = [
  {
    cycle: "2025 – 2026",
    cycleNumber: 7,
    kind: "photo",
    title: "Soil-analysis rover",
    body: "The current cycle: a rover built to reach the ground and sample it. Wide printed wheels for loose terrain and a front collection head, shown here as an assembled prototype during fit checks.",
    src: `${IMG}/mission-25-26.jpg`,
    alt: "3D-printed soil-analysis rover prototype with wide white wheels and an orange front collection head, on a workbench",
    aspect: "aspect-[1500/758]",
  },
  {
    cycle: "2024 – 2025",
    cycleNumber: 6,
    kind: "render",
    title: "Full-vehicle payload integration",
    body: "Payload does not stop at the payload. This vehicle-level section view places the electronics bay, its bulkheads, and the payload volume inside the airframe — the drawing Launch Vehicle and Payload work from together to confirm everything physically fits.",
    src: `${IMG}/mission-24-25.jpg`,
    alt: "Transparent CAD section view of the whole rocket showing the internal bulkheads, electronics boards, and payload bay",
    aspect: "aspect-[2400/1350]",
  },
  {
    cycle: "2023 – 2024",
    cycleNumber: 5,
    kind: "photo",
    title: "Coaxial-helicopter STEMnaut lander",
    body: "Two counter-rotating rotor sets on a single shaft — a coaxial helicopter built to carry the mission's STEMnaut crew and descend under its own control. Photographed here during ground checks before flight.",
    src: `${IMG}/mission-23-24.jpg`,
    alt: "Coaxial helicopter payload with two counter-rotating rotor sets on a single shaft, standing on a cone during ground testing",
    aspect: "aspect-[1128/1296]",
  },
  {
    cycle: "2022 – 2023",
    cycleNumber: 4,
    kind: "render",
    title: "Self-righting tracked rover",
    body: "A tracked rover that had to survive being packed in a rocket, released, and then recover from whatever orientation it landed in. The design pack covers the retention interface, the release mechanism, self-righting legs, a 360° camera mast, and the six-inch shell it all had to fit inside.",
    src: `${IMG}/mission-22-23.jpg`,
    alt: "Multi-view CAD sheet of a tracked rover annotated with self-righting legs, retention release mechanism, camera, and the payload shell it packs into",
    aspect: "aspect-[1600/1600]",
  },
  {
    cycle: "2021 – 2022",
    cycleNumber: 3,
    kind: "render",
    title: "Instrumented capsule",
    body: "A sealed cylindrical capsule sized to the body tube, carrying a single-board computer and its supporting electronics on an internal rail. The transparent shell in the render is how the division checks clearance and cable routing before anything is machined.",
    src: `${IMG}/mission-21-22.jpg`,
    alt: "CAD render of a cylindrical payload capsule with a transparent red shell revealing a single-board computer mounted inside",
    aspect: "aspect-[1980/1306]",
  },
  {
    cycle: "2020 – 2021",
    cycleNumber: 2,
    kind: "render",
    title: "Quadcopter deployment concept",
    body: "A four-rotor aircraft designed to be carried inside the airframe and released in flight. The CAD shows the folding-arm structure, camera mount, single-board computer, and landing gear packed into the volume a rocket body tube allows.",
    src: `${IMG}/mission-20-21.jpg`,
    alt: "CAD render of a quadcopter payload with green propellers, camera mount, single-board computer, and landing gear",
    aspect: "aspect-[1444/940]",
  },
  {
    cycle: "2019 – 2020",
    cycleNumber: 1,
    kind: "photo",
    title: "Six-legged walking robot",
    body: "The earliest payload in the team's record: a servo-driven hexapod built around a single microcontroller board, with every leg independently actuated. Walking gait rather than wheels — a deliberately hard first problem in coordinated actuation.",
    src: `${IMG}/mission-19-20.jpg`,
    alt: "Six-legged robot with black articulated legs, servo motors, and a microcontroller board wired on a workbench",
    aspect: "aspect-[1371/1148]",
  },
];

const responsibilities = [
  {
    title: "Electronics & sensor system design",
    body: "Choosing, wiring, and powering the sensors that let the payload perceive anything at all.",
  },
  {
    title: "Embedded systems & programming",
    body: "The onboard software that runs the mission — unattended, once, with no chance to intervene.",
  },
  {
    title: "Mechanical design & integration",
    body: "Making the machine fit, mount, survive launch loads, and release cleanly from the airframe.",
  },
  {
    title: "Mission logic & data handling",
    body: "Deciding what the payload does after separation, and what it records while doing it.",
  },
  {
    title: "Testing & verification",
    body: "Proving on the bench and in the field that the sequence works before it has to work in flight.",
  },
];

const tools = [
  "Embedded systems",
  "Microcontrollers & sensors",
  "C / C++ / Python",
  "PCB & circuit design",
  "CAD & mechanical integration",
];

/**
 * Technical renders arrive on white backgrounds. Floating one directly on a
 * black page reads as a broken asset, so each is given a deliberate plate —
 * same reasoning as Flight Performance's figures, tuned here for a mixed set
 * where photographs sit in the same column and must NOT be plated.
 */
function MissionMedia({ mission }: { mission: Mission }) {
  if (mission.kind === "photo") {
    return (
      <div
        className={cn(
          "relative w-full overflow-hidden rounded-xl border border-white/10",
          mission.aspect,
        )}
      >
        <Image
          src={mission.src}
          alt={mission.alt}
          fill
          sizes="(max-width: 1024px) 100vw, 62vw"
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div className="overflow-hidden border border-white/10 bg-ink-900">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-300">
          CAD
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-steel">
          {mission.cycle}
        </span>
      </div>
      <div className={cn("relative w-full bg-white", mission.aspect)}>
        <Image
          src={mission.src}
          alt={mission.alt}
          fill
          sizes="(max-width: 1024px) 100vw, 62vw"
          className="object-contain"
        />
      </div>
    </div>
  );
}

export default function PayloadPage() {
  return (
    <>
      {/* ── SECTION 1 — Hero ──────────────────────────────────────────────── */}
      <PageHero
        media={{
          image: `${IMG}/mission-25-26.jpg`,
          alt: "The 2025–2026 soil-analysis rover prototype assembled on a workbench",
        }}
        index="/ Technical Division"
        eyebrow="DRACO Division"
        title="Payload"
        description="Building the mission system that gives each rocket a purpose beyond flight."
        overlayClassName="bg-black/35"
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
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-20">
          <SectionHeader
            index="/ Overview"
            eyebrow="A Rocket With Something To Do"
            title="Every year, a different machine"
          />
          <Reveal delay={0.05}>
            <p className="border-l-2 border-brand-500/60 pl-6 text-lg leading-relaxed text-platinum/85 sm:text-xl">
              Payload builds the mission system that gives each rocket a purpose beyond
              flight — combining mechanical design, electronics, programming, and testing
              to complete the objective the competition sets that year.
            </p>
            <p className="mt-6 pl-6 text-base leading-relaxed text-steel">
              Because the objective changes every cycle, so does the hardware. The
              division has built a walking robot, an aircraft, a sealed capsule, two
              rovers, and a helicopter — and started each one from a blank page.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── SECTION 3 — Mission archive (year rail) ───────────────────────── */}
      <section className="section-y border-t border-white/10">
        <div className="container-page">
          <SectionHeader
            index="/ Archive"
            eyebrow="Seven Cycles"
            title="The payload record"
            description="One mission per competition year, newest first. The through-line is not a single machine — it is a division that rebuilds its entire discipline stack annually and keeps flying."
          />

          <div className="relative mt-16">
            {/* Chronology spine (desktop) */}
            <div
              aria-hidden
              className="absolute left-[7.5rem] top-2 hidden h-[calc(100%-1rem)] w-px bg-gradient-to-b from-brand-500/50 via-white/10 to-transparent lg:block"
            />

            <div className="space-y-16 lg:space-y-24">
              {missions.map((m) => (
                <Reveal key={m.cycle}>
                  <article className="lg:grid lg:grid-cols-[7.5rem_1fr] lg:gap-14">
                    {/* Year rail */}
                    <div className="relative lg:pt-1 lg:text-right">
                      <span
                        aria-hidden
                        className="absolute -right-[0.3rem] top-2.5 hidden h-2 w-2 rotate-45 border border-brand-300/70 bg-black lg:block"
                      />
                      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-brand-300 lg:pr-6">
                        {m.cycle}
                      </p>
                      <p className="mt-1.5 hidden font-mono text-[10px] uppercase tracking-[0.18em] text-steel lg:block lg:pr-6">
                        Cycle {String(m.cycleNumber).padStart(2, "0")}
                      </p>
                    </div>

                    {/* Entry */}
                    <div className="mt-5 lg:mt-0">
                      <h3 className="display-xl text-2xl text-white sm:text-[1.75rem]">
                        {m.title}
                      </h3>
                      <p className="mt-4 max-w-2xl text-base leading-relaxed text-platinum/80">
                        {m.body}
                      </p>
                      {/* ~25% smaller on desktop only (max-w-3xl → max-w-xl,
                          768px → 576px) — mobile/tablet keep the original
                          size since the column itself already constrains
                          them well under 768px. */}
                      <div className="mt-7 max-w-3xl lg:max-w-xl">
                        <MissionMedia mission={m} />
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 4 — Retention & release (CAD + real hardware) ─────────── */}
      <section className="section-y border-t border-white/10">
        <div className="container-page">
          <SectionHeader
            index="/ Detail"
            eyebrow="Retention & Release"
            title="Getting there is half the mission"
            description="A payload spends the entire ascent clamped inside a body tube under launch loads. It has to hold, then let go, then work — and every one of those three has to be designed and tested separately."
          />

          <div className="mt-12 grid gap-8 lg:grid-cols-2 lg:gap-12">
            <Reveal>
              <figure className="h-full">
                <div className="overflow-hidden border border-white/10 bg-ink-900">
                  <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-300">
                      CAD
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-steel">
                      Stowed configuration
                    </span>
                  </div>
                  <div className="relative aspect-[2400/1920] w-full bg-white">
                    <Image
                      src={`${IMG}/payload-remodeled.webp`}
                      alt="CAD render of the tracked rover stowed inside the transparent payload tube with its retention rails and springs"
                      fill
                      sizes="(max-width: 1024px) 100vw, 46vw"
                      className="object-contain"
                    />
                  </div>
                </div>
                <figcaption className="mt-4 text-sm leading-relaxed text-steel">
                  The rover in its stowed state — rails, retention hardware, and the
                  clearance it needs to slide free once the airframe opens.
                </figcaption>
              </figure>
            </Reveal>

            <Reveal delay={0.08}>
              <figure className="h-full">
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/10 bg-ink-950">
                  <LoopVideo
                    src={`${VID}/payload-rover.mp4`}
                    poster={`${IMG}/payload-rover-poster.jpg`}
                    alt="The tracked rover driving under its own power during a floor test"
                  />
                  <div aria-hidden className="absolute inset-0 scrim-b opacity-40" />
                  <span className="absolute bottom-3 left-4 font-mono text-[10px] uppercase tracking-[0.18em] text-platinum/80">
                    Drive test
                  </span>
                </div>
                <figcaption className="mt-4 text-sm leading-relaxed text-steel">
                  And the same rover built and driving. A design is not verified until the
                  hardware moves on its own.
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── SECTION 5 — What Payload owns ─────────────────────────────────── */}
      <section className="section-y border-t border-white/10">
        <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeader
            index="/ Scope"
            eyebrow="Core Responsibilities"
            title="What Payload owns"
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
              <p className="mt-8 text-sm leading-relaxed text-steel">
                Payload is the division where mechanical, electrical, and software
                engineering have to agree with each other — a member who joins for one of
                the three usually leaves having done all three.
              </p>
            </Reveal>
          </div>

          <div>
            <SectionHeader index="/ Why It Matters" eyebrow="Impact on DRACO" title="The bottom line" />
            <Reveal className="mt-8">
              <p className="border-l-2 border-brand-500/60 pl-6 text-xl leading-relaxed text-platinum/90">
                Payload turns each flight into a mission. It is where mechanical,
                electrical, and software engineering converge to achieve a real objective
                in the air — and the reason a DRACO launch is measured by more than
                altitude.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── SECTION 7 — Closing ───────────────────────────────────────────── */}
      <CinematicCTA
        media={{
          image: `${IMG}/mission-23-24.jpg`,
          alt: "The coaxial-helicopter payload during ground testing",
        }}
        eyebrow="/ Join Payload"
        title="Next year's machine has not been designed yet"
        description="Every cycle Payload starts over with a new objective. If you want to build electronics, write embedded software, or design mechanisms that have to work the first time, this is the division."
        buttons={[
          { label: "Meet the Payload Team", href: "/team?division=payload", variant: "primary" },
          { label: "Join the Team", href: "/join-us", variant: "secondary" },
        ]}
      />
    </>
  );
}
