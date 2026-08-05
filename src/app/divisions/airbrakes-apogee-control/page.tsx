import type { Metadata } from "next";
import Image from "next/image";
import { Gauge, Cpu, Cog } from "lucide-react";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { CinematicCTA } from "@/components/media/CinematicCTA";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";
import { heroScrollCoverContentClassName } from "@/lib/heroScrollCover";
import { AirbrakesHero } from "./AirbrakesHero";

export const metadata: Metadata = {
  title: "Airbrakes & Apogee Control",
  description:
    "Airbrakes & Apogee Control develops DRACO's active drag control system — the mechanism, actuation, onboard electronics, control logic, and testing that close the gap between predicted and achieved apogee.",
};

/**
 * Custom page for the Airbrakes & Apogee Control division. This static route
 * overrides the generic /divisions/[slug] template (the slug is filtered out of
 * that route's generateStaticParams).
 *
 * The page is built as a CONTROL LOOP, because that is literally what the
 * division builds: sense → decide → actuate, running onboard during ascent.
 * The three-stage section is the spine of the page and each stage is backed by
 * a real artifact (the board, the code, the bench rig) rather than an icon.
 *
 * Ownership boundary is explicit and load-bearing: this division owns the
 * mechanism, actuation, electronics, control logic, and testing. It does NOT
 * own CFD, RocketPy, or Monte Carlo — Flight Performance does, and the page
 * says so (see AGENTS.md, Content Accuracy Rules).
 */
const IMG = "/images/divisions/airbrakes-apogee-control";
const VID = "/videos/divisions";

const heroBadges = ["Active Drag Control", "Servo Actuation", "Onboard Control Logic", "Bench & Flight Testing"];

const loop: {
  n: string;
  icon: typeof Gauge;
  stage: string;
  title: string;
  body: string;
  src: string;
  alt: string;
  aspect: string;
  plate: boolean;
  caption: string;
}[] = [
  {
    n: "01",
    icon: Gauge,
    stage: "Sense",
    title: "Know where you are, and how fast",
    body: "The onboard board carries a barometric pressure sensor and an inertial measurement unit, so the system can estimate altitude and motion continuously through the burn and coast phases.",
    src: `${IMG}/pcb.png`,
    alt: "Circuit board layout for the ACS PCB 2026 v1, showing footprints for a BMP390 barometric sensor, an ICM-20948 IMU, and a servo-driver header",
    aspect: "aspect-[1390/983]",
    plate: true,
    caption: "ACS PCB, 2026 revision 1 — barometer, IMU, and servo-driver headers on a single board.",
  },
  {
    n: "02",
    icon: Cpu,
    stage: "Decide",
    title: "Compare to the target, every cycle",
    body: "Onboard logic takes that state estimate, projects where the vehicle would coast to if it did nothing, and decides how far the flaps should be open right now. It runs unattended — there is no link to the ground during the seconds that matter.",
    src: `${IMG}/programming.jpg`,
    alt: "A DRACO member writing the airbrakes control software on a laptop",
    aspect: "aspect-[1537/1024]",
    plate: false,
    caption: "Control software development — the decision layer between the sensors and the servo.",
  },
  {
    n: "03",
    icon: Cog,
    stage: "Actuate",
    title: "Move the flaps, add the drag",
    body: "A servo drives the linkage that pushes the flaps out into the airflow. More surface means more drag, which means less remaining altitude — the only control authority the vehicle has after the motor burns out.",
    src: `${IMG}/velocity-test.jpg`,
    alt: "Bench test setup with the airbrakes mechanism wired to a single-board computer, breadboard, and battery on a workbench",
    aspect: "aspect-[1318/1032]",
    plate: false,
    caption: "Bench rig — mechanism, controller, and power wired together before anything flies.",
  },
];

const responsibilities = [
  {
    title: "Active drag control system & airbrake mechanism",
    body: "The deployable surfaces themselves, and the linkage that drives them from a single actuator.",
  },
  {
    title: "Actuation system & servo control",
    body: "Sizing and commanding the actuator that has to move under aerodynamic load, repeatably.",
  },
  {
    title: "Onboard control logic & hardware",
    body: "The board, the firmware, and the decision loop that runs with no one watching.",
  },
  {
    title: "Sensors & software/hardware integration",
    body: "Making the electrical and mechanical halves behave as one system inside a body tube.",
  },
  {
    title: "Testing, with Flight Performance for aerodynamic validation",
    body: "Bench and ground testing here; simulation and aerodynamic validation in partnership with Flight Performance.",
  },
];

const tools = [
  "Control systems",
  "Servo actuation",
  "Embedded electronics & sensors",
  "Mechanical design",
  "Software/hardware integration",
];

export default function AirbrakesPage() {
  return (
    <>
      {/* ── SECTION 1 — Hero (bench test footage) ─────────────────────────── */}
      <AirbrakesHero
        videoSrc={`${VID}/airbrakes-testing.mp4`}
        posterSrc={`${IMG}/airbrakes-testing-poster.jpg`}
        badges={heroBadges}
      />

      {/* ── SECTION 2 — The problem ───────────────────────────────────────── */}
      <section className={cn("section-y", heroScrollCoverContentClassName)}>
        <div className="container-page">
          <SectionHeader
            align="center"
            index="/ Overview"
            eyebrow="The Apogee Problem"
            title="A rocket cannot be told to stop climbing"
            description="Once the motor burns out, the vehicle coasts. Everything that decides how high it ends up — motor performance, mass, wind, air density — was fixed before it left the rail. Unless something can add drag on the way up."
          />

          <Reveal delay={0.1} className="mt-14">
            <div className="mx-auto max-w-3xl border-l-2 border-brand-500/60 pl-6">
              <p className="text-lg leading-relaxed text-platinum/85">
                That is what this division builds: a set of flaps that open into the
                airflow during coast, under onboard control, to trade excess energy for
                accuracy. It gives the vehicle a way to correct toward its target apogee
                instead of simply arriving wherever physics leaves it.
              </p>
              <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.18em] text-brand-300">
                First integrated on Koeia, the 2026 vehicle
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── SECTION 3 — Where it lives in the vehicle ─────────────────────── */}
      <section className="section-y border-t border-white/10">
        <div className="container-page">
          <SectionHeader
            index="/ 01"
            eyebrow="Integration"
            title="Where the system lives"
            description="Airbrakes is not a bolt-on. The mechanism occupies a section of the airframe between the motor and the recovery bay, and every millimetre of that volume is shared with other divisions."
          />

          <Reveal className="mt-12">
            <figure className="border border-white/10 bg-ink-900">
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-300">
                  Fig. A
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-steel">
                  Aft airframe assembly
                </span>
              </div>
              <div className="relative aspect-[1920/481] w-full bg-white">
                <Image
                  src={`${IMG}/aft-airframe-assembly.png`}
                  alt="CAD section view of the aft airframe assembly, with the deployed airbrake flaps visible mid-body ahead of the fin can"
                  fill
                  sizes="(max-width: 1024px) 100vw, 90vw"
                  className="object-contain"
                  priority
                />
              </div>
              <figcaption className="border-t border-white/10 px-4 py-3 text-xs leading-relaxed text-steel">
                Section view of the aft airframe. The flaps sit mid-body, forward of the
                fin can — deployed here for clarity.
              </figcaption>
            </figure>
          </Reveal>

          <div className="mt-14 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
            <Reveal>
              <figure>
                <div className="overflow-hidden border border-white/10 bg-ink-900">
                  <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-300">
                      Fig. B
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-steel">
                      Mechanism assembly
                    </span>
                  </div>
                  <div className="relative aspect-[1773/1414] w-full bg-white">
                    <Image
                      src={`${IMG}/airbrakes-side.png`}
                      alt="CAD render of the airbrakes module with its flaps deployed, a controller board mounted on the upper deck, and the drive screw visible inside the housing"
                      fill
                      sizes="(max-width: 1024px) 100vw, 44vw"
                      className="object-contain"
                    />
                  </div>
                </div>
              </figure>
            </Reveal>

            <Reveal delay={0.08}>
              <h3 className="display-xl text-2xl text-white sm:text-3xl">
                One actuator, symmetric deployment
              </h3>
              <p className="mt-5 text-base leading-relaxed text-platinum/80">
                The flaps are linked so a single drive extends all of them together. That
                symmetry is not a convenience — asymmetric drag would push the vehicle off
                its heading, so the mechanism is designed to make uneven deployment
                mechanically difficult rather than merely unlikely.
              </p>
              <p className="mt-5 text-base leading-relaxed text-platinum/80">
                The controller mounts directly to the module, so the sensing, the decision,
                and the hardware being commanded all travel as one assembly.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── SECTION 4 — The control loop ──────────────────────────────────── */}
      <section className="section-y border-t border-white/10">
        <div className="container-page">
          <SectionHeader
            index="/ 02"
            eyebrow="The Control Loop"
            title="Sense → decide → actuate, onboard"
            description="During coast the system runs a closed loop with no human in it. Each stage below is a real part of the vehicle, not a diagram."
          />

          <div className="mt-14 space-y-14 lg:space-y-20">
            {loop.map((step, i) => (
              <Reveal key={step.n}>
                <div
                  className={cn(
                    "grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-16",
                  )}
                >
                  <div className={cn(i % 2 === 1 && "lg:order-2")}>
                    {step.plate ? (
                      <figure className="overflow-hidden border border-white/10 bg-ink-900">
                        <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
                          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-300">
                            {step.stage}
                          </span>
                          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-steel">
                            PCB layout
                          </span>
                        </div>
                        <div className={cn("relative w-full bg-white", step.aspect)}>
                          <Image
                            src={step.src}
                            alt={step.alt}
                            fill
                            sizes="(max-width: 1024px) 100vw, 46vw"
                            className="object-contain"
                          />
                        </div>
                        <figcaption className="border-t border-white/10 px-4 py-3 text-xs leading-relaxed text-steel">
                          {step.caption}
                        </figcaption>
                      </figure>
                    ) : (
                      <figure>
                        <div
                          className={cn(
                            "relative w-full overflow-hidden rounded-xl border border-white/10",
                            step.aspect,
                          )}
                        >
                          <Image
                            src={step.src}
                            alt={step.alt}
                            fill
                            sizes="(max-width: 1024px) 100vw, 46vw"
                            className="object-cover"
                          />
                        </div>
                        <figcaption className="mt-4 text-xs leading-relaxed text-steel">
                          {step.caption}
                        </figcaption>
                      </figure>
                    )}
                  </div>

                  <div className={cn(i % 2 === 1 && "lg:order-1")}>
                    <div className="flex items-center gap-4">
                      <step.icon className="h-6 w-6 text-brand-300" strokeWidth={1.5} />
                      <span className="font-mono text-sm text-brand-300">{step.n}</span>
                      <span className="h-px w-8 bg-brand-400/50" />
                      <span className="label">{step.stage}</span>
                    </div>
                    <h3 className="display-xl mt-5 text-2xl text-white sm:text-3xl">
                      {step.title}
                    </h3>
                    <p className="mt-5 max-w-lg text-base leading-relaxed text-platinum/80">
                      {step.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 5 — Division boundary ─────────────────────────────────── */}
      <section className="section-y border-t border-white/10">
        <div className="container-page">
          <SectionHeader
            index="/ 03"
            eyebrow="How The Work Divides"
            title="Built here, validated together"
            description="Apogee control sits on the boundary between mechanism and aerodynamics, so the division's scope is drawn deliberately."
          />

          <div className="mt-12 grid gap-px overflow-hidden border border-white/10 bg-white/10 lg:grid-cols-2">
            <div className="bg-ink-950 p-8 sm:p-10">
              <p className="label-violet">Airbrakes &amp; Apogee Control owns</p>
              <ul className="mt-6 space-y-3.5">
                {[
                  "The drag control mechanism and its structure",
                  "Actuation and servo control",
                  "Onboard control hardware and logic",
                  "Sensors and software/hardware integration",
                  "Bench and ground testing of the system",
                ].map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-platinum/85">
                    <span aria-hidden className="mt-2 h-1 w-1 shrink-0 bg-brand-400" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-ink-950 p-8 sm:p-10">
              <p className="label">Flight Performance provides</p>
              <ul className="mt-6 space-y-3.5">
                {[
                  "Computational fluid dynamics (CFD)",
                  "RocketPy and Monte Carlo analysis",
                  "Trajectory and apogee prediction",
                  "Aerodynamic validation of the drag model",
                ].map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-steel">
                    <span aria-hidden className="mt-2 h-1 w-1 shrink-0 bg-white/30" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-7 text-sm leading-relaxed text-steel">
                The two divisions work the same problem from opposite ends: one builds the
                thing that changes the drag, the other predicts what changing it will do.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 6 — Scope list ────────────────────────────────────────── */}
      <section className="section-y border-t border-white/10">
        <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeader
            index="/ Scope"
            eyebrow="Core Responsibilities"
            title="What this division owns"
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

      {/* ── SECTION 7 — Stack + impact ────────────────────────────────────── */}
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
                Airbrakes lets DRACO actively control its flight, closing the gap between
                predicted and achieved apogee — a defining capability for competitive
                performance, first integrated on the 2026 vehicle, Koeia.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── SECTION 8 — Closing ───────────────────────────────────────────── */}
      <CinematicCTA
        eyebrow="/ Join Airbrakes"
        title="Control Is Something You Build"
        description="Mechanism design, embedded electronics, and control software in one division — with hardware that has to make its own decisions in flight, with no one able to intervene."
        buttons={[
          {
            label: "Meet the Airbrakes Team",
            href: "/team?division=airbrakes-apogee-control",
            variant: "primary",
          },
          { label: "Join the Team", href: "/join-us", variant: "secondary" },
        ]}
      />
    </>
  );
}
