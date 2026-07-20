import type { Metadata } from "next";
import Image from "next/image";
import {
  ChevronDown,
  ArrowRight,
  Radio,
  Split,
  Wind,
  Umbrella,
  Cable,
  ClipboardCheck,
  type LucideIcon,
} from "lucide-react";
import { VideoBackground } from "@/components/media/VideoBackground";
import { LoopVideo } from "@/components/media/LoopVideo";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { CinematicCTA } from "@/components/media/CinematicCTA";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Recovery",
  description:
    "Recovery designs the systems that separate, deploy, and safely return DRACO rockets after flight — separation hardware, recovery avionics, parachute systems, descent control, and post-flight inspection.",
};

/**
 * Custom, video-led page for the Recovery division. This static route overrides
 * the generic /divisions/[slug] template (the slug is filtered out of that
 * route's generateStaticParams).
 *
 * Asset rule: every photo and video below appears exactly once. The hero and
 * separation clips are trimmed, muted MP4s — no source watermark or outro.
 */
const IMG = "/images/divisions/recovery";
const VID = "/videos/divisions";

const heroBadges = [
  "Dual Deployment",
  "Recovery Avionics",
  "Parachute Systems",
  "Separation Testing",
];

const flow = ["Apogee Separation", "Drogue Descent", "Main Deployment", "Safe Landing"];

type StepMedia =
  | { kind: "image"; src: string; alt: string; aspect: string }
  | { kind: "video"; src: string; poster: string; alt: string; aspect: string };

const sequence: { n: string; title: string; caption: string; media: StepMedia }[] = [
  {
    n: "01",
    title: "Flight Detection",
    caption:
      "Recovery avionics monitor flight events and prepare the system for separation and deployment.",
    media: {
      kind: "image",
      src: `${IMG}/avionics.jpeg`,
      alt: "Recovery avionics and separation hardware",
      aspect: "aspect-[16/10]",
    },
  },
  {
    n: "02",
    title: "Separation Testing",
    caption: "Ground tests verify that rocket sections can separate reliably before flight.",
    media: {
      kind: "video",
      src: `${VID}/recovery-separation.mp4`,
      poster: `${IMG}/separation-poster.jpg`,
      alt: "Ground separation test of the rocket sections",
      aspect: "aspect-video",
    },
  },
  {
    n: "03",
    title: "Parachute Preparation",
    caption:
      "Parachutes are folded, inspected, and packed carefully to support reliable deployment.",
    media: {
      kind: "image",
      src: `${IMG}/parachute-packing.jpeg`,
      alt: "Folding and packing the main parachute",
      aspect: "aspect-[16/10]",
    },
  },
  {
    n: "04",
    title: "Controlled Descent",
    caption:
      "After deployment, the recovery system slows the rocket and reduces landing energy.",
    media: {
      kind: "image",
      src: `${IMG}/descent.jpeg`,
      alt: "Rocket descending under deployed parachutes",
      aspect: "aspect-[4/5]",
    },
  },
];

const systems: { icon: LucideIcon; title: string; body: string }[] = [
  { icon: Radio, title: "Recovery Avionics", body: "Altimeters and electronics that detect flight events and trigger deployment." },
  { icon: Split, title: "Separation System", body: "Hardware that separates rocket sections at the correct moment." },
  { icon: Wind, title: "Drogue Parachute", body: "Stabilizes and slows the rocket after apogee." },
  { icon: Umbrella, title: "Main Parachute", body: "Reduces descent velocity for safe landing." },
  { icon: Cable, title: "Shock Cords & Attachments", body: "Transfer recovery loads between vehicle sections." },
  { icon: ClipboardCheck, title: "Packing & Inspection", body: "Checklists and preparation steps that improve deployment reliability." },
];

function StepMediaFrame({ media }: { media: StepMedia }) {
  return (
    <div
      className={cn(
        "relative w-full overflow-hidden border border-white/10 bg-ink-950",
        media.aspect,
      )}
    >
      {media.kind === "video" ? (
        <LoopVideo src={media.src} poster={media.poster} alt={media.alt} />
      ) : (
        <Image
          src={media.src}
          alt={media.alt}
          fill
          sizes="(max-width: 1024px) 100vw, 46vw"
          className="object-cover object-center"
        />
      )}
      <div aria-hidden className="absolute inset-0 scrim-b opacity-40" />
    </div>
  );
}

export default function RecoveryPage() {
  return (
    <>
      {/* ── SECTION 1 — Hero (video) ──────────────────────────────────────── */}
      <section className="relative flex min-h-screen items-end overflow-hidden">
        <VideoBackground
          source={{
            video: `${VID}/recovery-hero.mp4`,
            poster: `${IMG}/hero-poster.jpg`,
            image: `${IMG}/hero-poster.jpg`,
            alt: "DRACO rocket descending under a deployed parachute",
          }}
          overlay="left"
          priority
          showPlaceholderLabel={false}
        />

        <div className="container-page relative z-10 w-full pb-16 pt-36 sm:pb-20 sm:pt-44">
          <div className="max-w-3xl">
            <Reveal>
              <div className="mb-6 flex items-center gap-3">
                <span className="label-violet">/ Technical Division</span>
                <span className="h-px w-8 bg-brand-400/60" />
                <span className="label">DRACO Division</span>
              </div>
            </Reveal>
            <Reveal delay={0.05}>
              <h1 className="display-hero text-5xl text-white sm:text-6xl lg:text-7xl">
                Recovery
              </h1>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-platinum/80">
                Designing the systems that separate, deploy, and safely return DRACO
                rockets after flight.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-9 flex flex-wrap gap-2.5">
                {heroBadges.map((badge) => (
                  <span
                    key={badge}
                    className="border border-white/20 bg-white/[0.04] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-platinum/90 backdrop-blur-sm"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </div>

        {/* Subtle scroll cue */}
        <div aria-hidden className="absolute inset-x-0 bottom-7 z-10 flex justify-center">
          <span className="flex h-9 w-9 animate-bounce items-center justify-center rounded-full border border-white/20 text-platinum/70">
            <ChevronDown className="h-4 w-4" />
          </span>
        </div>
      </section>

      {/* ── SECTION 2 — More Than Parachutes ──────────────────────────────── */}
      <section className="section-y border-t border-white/10">
        <div className="container-page">
          <SectionHeader
            align="center"
            index="/ Overview"
            eyebrow="More Than Parachutes"
            title="Bringing the rocket back safely"
            description="Recovery designs and validates the systems that separate the rocket, deploy parachutes, protect onboard electronics, and reduce landing loads so the vehicle can return safely after flight."
          />

          <Reveal delay={0.1} className="mt-12">
            <ol className="flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              {flow.map((stage, i) => (
                <li key={stage} className="flex items-center justify-center gap-3">
                  <span className="flex items-center gap-3 border border-white/12 bg-white/[0.02] px-4 py-2.5">
                    <span className="font-mono text-[10px] text-brand-300">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm tracking-wide text-platinum/90">{stage}</span>
                  </span>
                  {i < flow.length - 1 && (
                    <ArrowRight className="h-4 w-4 shrink-0 rotate-90 text-brand-400/70 sm:rotate-0" />
                  )}
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* ── SECTION 3 — Recovery Sequence (alternating timeline) ──────────── */}
      <section className="section-y border-t border-white/10">
        <div className="container-page">
          <SectionHeader
            index="/ Sequence"
            eyebrow="Recovery Sequence"
            title="Test → Pack → Deploy → Recover"
            description="Every flight depends on a carefully tested sequence of separation, deployment, descent, and landing."
          />

          <div className="relative mt-16">
            {/* Center spine (desktop) */}
            <div
              aria-hidden
              className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-brand-500/40 to-transparent lg:block"
            />

            <div className="space-y-14 lg:space-y-24">
              {sequence.map((s, i) => {
                const mediaLeft = i % 2 === 0;
                return (
                  <Reveal key={s.n}>
                    <div className="relative lg:grid lg:grid-cols-2 lg:items-center lg:gap-16">
                      {/* Spine node (desktop) */}
                      <span
                        aria-hidden
                        className="absolute left-1/2 top-1/2 hidden h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rotate-45 border border-brand-300/70 bg-ink-950 lg:block"
                      />

                      {/* Media */}
                      <div className={cn(mediaLeft ? "lg:order-1" : "lg:order-2")}>
                        <StepMediaFrame media={s.media} />
                      </div>

                      {/* Text */}
                      <div
                        className={cn(
                          "mt-5 lg:mt-0",
                          mediaLeft
                            ? "lg:order-2 lg:pl-12"
                            : "lg:order-1 lg:pr-12 lg:text-right",
                        )}
                      >
                        <div
                          className={cn(
                            "flex items-center gap-3",
                            !mediaLeft && "lg:flex-row-reverse",
                          )}
                        >
                          <span className="font-mono text-sm text-brand-300">{s.n}</span>
                          <span className="h-px w-8 bg-brand-400/50" />
                        </div>
                        <h3 className="display-xl mt-3 text-2xl text-white">{s.title}</h3>
                        <p
                          className={cn(
                            "mt-3 max-w-md text-sm leading-relaxed text-steel",
                            !mediaLeft && "lg:ml-auto",
                          )}
                        >
                          {s.caption}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 4 — Core Recovery Systems ─────────────────────────────── */}
      <section className="section-y border-t border-white/10">
        <div className="container-page">
          <SectionHeader
            index="/ Scope"
            eyebrow="Core Recovery Systems"
            title="What Recovery owns"
          />

          <div className="mt-14 grid gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {systems.map((sys, i) => (
              <Reveal key={sys.title} delay={Math.min(i * 0.05, 0.25)}>
                <div className="group h-full bg-ink-950 p-7 transition-colors hover:bg-white/[0.03]">
                  <sys.icon
                    className="h-6 w-6 text-brand-300 transition-colors group-hover:text-brand-200"
                    strokeWidth={1.5}
                  />
                  <h3 className="display-xl mt-5 text-lg text-white">{sys.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-steel">{sys.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 5 — After Touchdown ───────────────────────────────────── */}
      <section className="section-y border-t border-white/10">
        <div className="container-page grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
          <Reveal>
            <p className="label-violet mb-5">/ Conclusion</p>
            <h2 className="display-xl text-3xl text-white sm:text-4xl lg:text-[2.75rem]">
              After Touchdown
            </h2>
            <p className="mt-6 border-l-2 border-brand-500/60 pl-6 text-lg leading-relaxed text-platinum/85">
              Recovery does not end at deployment. After landing, the team inspects the
              vehicle, parachutes, shock cords, and recovery hardware to understand system
              performance and improve the next flight.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="relative aspect-[4/5] w-full overflow-hidden border border-white/10">
              <Image
                src={`${IMG}/post-flight.jpeg`}
                alt="Rocket and parachutes laid out on the ground for post-flight inspection"
                fill
                sizes="(max-width: 1024px) 100vw, 46vw"
                className="object-cover object-center"
              />
              <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 scrim-b" />
              <div className="absolute bottom-4 left-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-brand-300">
                  Post-Flight Inspection
                </p>
                <p className="mt-1 text-sm text-platinum/85">Recovered intact and reusable</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── SECTION 6 — Closing CTA ───────────────────────────────────────── */}
      <CinematicCTA
        eyebrow="/ Recovery"
        title="Designed to Bring It Back"
        description="From avionics and separation testing to parachute packing and post-flight inspection, Recovery makes sure every DRACO rocket has a reliable path back to the ground."
        buttons={[
          { label: "Meet the Recovery Team", href: "/team?division=recovery", variant: "primary" },
          { label: "Explore Our Rockets", href: "/rockets", variant: "secondary" },
        ]}
      />
    </>
  );
}
