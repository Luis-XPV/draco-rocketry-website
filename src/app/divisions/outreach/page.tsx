import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { CinematicCTA } from "@/components/media/CinematicCTA";
import { Reveal } from "@/components/Reveal";
import { heroScrollCoverContentClassName } from "@/lib/heroScrollCover";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Outreach",
  description:
    "Outreach represents DRACO beyond the rocket — STEM education, school visits, campus events, industry summits, and media across Puerto Rico.",
};

/**
 * Custom, photo-led page for the Outreach division. This static route overrides
 * the generic /divisions/[slug] template (the slug is filtered out of that
 * route's generateStaticParams).
 *
 * Structure is organized by AUDIENCE rather than by activity, because that is
 * what actually differs between these events: a classroom of high-school
 * students, a professional aerospace summit, a newsroom, and prospective
 * members on campus each need a different conversation. Every photo on the page
 * maps to one of those audiences.
 *
 * Photos keep their natural aspect ratios (Flight Performance's uniform figure
 * plates would flatten exactly what makes these read as human).
 */
const IMG = "/images/divisions/outreach";

const heroBadges = ["STEM Education", "School Visits", "Campus Events", "Community & Media"];

const responsibilities = [
  {
    title: "STEM outreach & educational programming",
    body: "Building sessions that turn a rocket into something a student can actually picture themselves working on.",
  },
  {
    title: "School visits & community events",
    body: "Taking real hardware into classrooms and public spaces across the island.",
  },
  {
    title: "Public engagement & recruitment support",
    body: "Representing the team wherever prospective members and the wider community encounter DRACO.",
  },
  {
    title: "Representing Puerto Rico's aerospace talent",
    body: "Showing that a competitive high-power rocketry program is being built here, by students from here.",
  },
  {
    title: "Building relationships across the STEM community",
    body: "Keeping DRACO connected to the schools, organizations, and professionals who share the mission.",
  },
];

export default function OutreachPage() {
  return (
    <>
      {/* ── SECTION 1 — Hero ──────────────────────────────────────────────── */}
      <PageHero
        media={{
          image: `${IMG}/hero.jpg`,
          alt: "DRACO's exhibition table with rocket hardware and the team's mission banner",
        }}
        index="/ Communications Division"
        eyebrow="DRACO Division"
        title="Outreach"
        description="Inspiring the next generation of STEM students through rocketry, education, and community engagement."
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
            eyebrow="Beyond the Rocket"
            title="The division that carries the mission outward"
          />
          <Reveal delay={0.05}>
            <p className="border-l-2 border-brand-500/60 pl-6 text-lg leading-relaxed text-platinum/85 sm:text-xl">
              Outreach represents DRACO beyond the rocket — promoting STEM education,
              connecting with the community, and inspiring students across Puerto Rico.
              The division builds the next generation of STEM professionals and
              represents Puerto Rico&apos;s aerospace future.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── SECTION 3 — Classrooms ────────────────────────────────────────── */}
      <section className="section-y border-t border-white/10">
        <div className="container-page">
          <SectionHeader
            index="/ 01"
            eyebrow="Classrooms"
            title="Hardware in the room changes the conversation"
            description="A slide deck explains what a rocketry team does. An airframe on the desk in front of a student is what makes it feel reachable."
          />

          <div className="mt-12 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-16">
            <Reveal>
              <figure>
                <div className="relative aspect-[1200/960] w-full overflow-hidden rounded-xl">
                  <Image
                    src={`${IMG}/school-visit.jpg`}
                    alt="Four DRACO members presenting the team's divisions to high-school students, with rocket hardware on the desk in front of them"
                    fill
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-steel">
                  School visit · presenting the team&apos;s nine divisions
                </figcaption>
              </figure>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="text-base leading-relaxed text-platinum/80">
                Members walk students through how the team is actually organized — every
                division, from structures and recovery to payload and business — and bring
                real components for them to see up close.
              </p>
              <p className="mt-5 text-base leading-relaxed text-platinum/80">
                The goal is not to recruit a fourteen-year-old. It is to make aerospace
                engineering look like something students in Puerto Rico do, so that when
                the decision comes years later, it already feels possible.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── SECTION 4 — Industry & media (asymmetric pairing) ─────────────── */}
      <section className="section-y border-t border-white/10">
        <div className="container-page">
          <SectionHeader
            index="/ 02"
            eyebrow="Industry & Media"
            title="Two very different rooms"
            description="The same hardware, presented to a professional aerospace audience and to the general public, requires two different conversations."
          />

          <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-12">
            <Reveal>
              <figure>
                <div className="relative aspect-[1066/1332] w-full overflow-hidden rounded-xl">
                  <Image
                    src={`${IMG}/caribbean-space-summit.jpg`}
                    alt="DRACO members setting up rocket hardware and awards at their table during the Caribbean Space Summit"
                    fill
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-steel">
                  Caribbean Space Summit · industry audience
                </figcaption>
                <p className="mt-4 text-base leading-relaxed text-platinum/80">
                  At a professional summit the audience already knows what a rocket is.
                  Here the conversation is about design decisions, flight results, and what
                  a student team in Puerto Rico is capable of building.
                </p>
              </figure>
            </Reveal>

            <Reveal delay={0.08} className="lg:pt-16">
              <figure>
                <div className="relative aspect-[1206/898] w-full overflow-hidden rounded-xl">
                  <Image
                    src={`${IMG}/noticentro.jpg`}
                    alt="DRACO rocket components and payload hardware displayed on a NotiCentro table for a media appearance"
                    fill
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-steel">
                  NotiCentro · press &amp; public
                </figcaption>
                <p className="mt-4 text-base leading-relaxed text-platinum/80">
                  Media coverage reaches the people who will never attend a launch or a
                  summit — families, future students, and the island at large. It is how
                  the team&apos;s work becomes part of a wider story about Puerto Rico.
                </p>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── SECTION 5 — Campus (full-bleed feature) ───────────────────────── */}
      <section className="relative flex min-h-[85vh] items-end overflow-hidden">
        <Image
          src={`${IMG}/open-house.jpg`}
          alt="The DRACO team gathered at their booth during a UPRM campus open house, with rocket hardware and the team banner on display"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div aria-hidden className="absolute inset-0 scrim-b" />
        <div aria-hidden className="absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-black to-transparent" />

        <div className="container-page relative z-10 w-full pb-16 pt-32 sm:pb-20">
          <Reveal>
            <div className="max-w-2xl">
              <div className="mb-5 flex items-center gap-3">
                <span className="label-violet">/ 03</span>
                <span className="h-px w-8 bg-brand-400/50" />
                <span className="label">Campus</span>
              </div>
              <h2 className="display-xl text-3xl leading-[1.08] text-white sm:text-4xl lg:text-5xl">
                Where the next members come from
              </h2>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-platinum/85 sm:text-lg">
                Campus events are the front door. Prospective members meet the team, handle
                the hardware, and find out that no experience is required — commitment
                matters most.
              </p>
              <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-platinum/60">
                UPRM open house · recruitment
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── SECTION 6 — What this division owns ───────────────────────────── */}
      <section className="section-y">
        <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeader
            index="/ Scope"
            eyebrow="Core Responsibilities"
            title="What Outreach owns"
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

      {/* ── SECTION 7 — Impact ────────────────────────────────────────────── */}
      <section className="section-y border-t border-white/10">
        <div className="container-page">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <span className="label-violet">/ Why It Matters</span>
              <p className="mt-8 text-xl leading-relaxed text-platinum/90 sm:text-2xl">
                Outreach extends DRACO&apos;s mission beyond the launch rail — inspiring
                students who may one day join the team, or the aerospace industry itself.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── SECTION 8 — Closing ───────────────────────────────────────────── */}
      <CinematicCTA
        media={{
          image: `${IMG}/open-house.jpg`,
          alt: "The DRACO team at their campus open-house booth",
        }}
        eyebrow="/ Join the Mission"
        title="The next generation is already in the room"
        description="Outreach is how DRACO reaches the students, families, and partners who will carry Puerto Rico's aerospace future forward."
        buttons={[
          { label: "Meet the Outreach Team", href: "/team?division=outreach", variant: "primary" },
          { label: "Join the Team", href: "/join-us", variant: "secondary" },
        ]}
      />
    </>
  );
}
