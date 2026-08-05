import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { divisions, getDivisionBySlug } from "@/data/divisions";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { MediaSection } from "@/components/media/MediaSection";
import { CinematicCTA } from "@/components/media/CinematicCTA";
import { Reveal } from "@/components/Reveal";
import { heroScrollCoverContentClassName } from "@/lib/heroScrollCover";

// Slugs with a dedicated, custom-designed page under src/app/divisions/<slug>/.
// They are excluded here so this generic template doesn't also generate them.
//
// As of 2026-07-29 every current division has a custom page, so this template
// generates nothing. It is kept deliberately: a division added to
// `src/data/divisions.ts` tomorrow gets a complete, correct page immediately,
// with no code, and can be promoted to a custom one later.
const CUSTOM_DIVISION_PAGES = new Set([
  "launch-vehicle",
  "recovery",
  "flight-performance",
  "outreach",
  "payload",
  "airbrakes-apogee-control",
  "business",
  "safety",
  "social-media",
]);

export function generateStaticParams() {
  return divisions
    .filter((d) => !CUSTOM_DIVISION_PAGES.has(d.slug))
    .map((d) => ({ slug: d.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const division = getDivisionBySlug(params.slug);
  if (!division) return { title: "Division" };
  return { title: division.name, description: division.summary };
}

export default function DivisionPage({ params }: { params: { slug: string } }) {
  const division = getDivisionBySlug(params.slug);
  if (!division) notFound();

  const { name, tagline, whatWeDo, coreResponsibilities, tools, impact } = division;
  const media = {
    video: division.video,
    image: division.image ?? division.fallbackImage,
    placeholderLabel: `${name} footage`,
  };

  return (
    <>
      <PageHero
        media={media}
        index={division.category === "technical" ? "/ Technical Division" : "/ Communications Division"}
        eyebrow="DRACO Division"
        title={name}
        description={tagline}
        bottomFade
        scrollCover
      />

      {/* What We Do — large cinematic media split */}
      <MediaSection
        media={media}
        index="/ Overview"
        eyebrow="What We Do"
        title={`Inside ${name}`}
        body={whatWeDo}
        ctas={[
          { label: "View Division Team", href: `/team?division=${division.slug}`, variant: "primary" },
        ]}
        mediaSide="right"
        className={heroScrollCoverContentClassName}
      />

      {/* Core Responsibilities — editorial numbered list */}
      <section className="section-y border-t border-white/10 pt-20">
        <div className="container-page">
          <SectionHeader
            index="/ Scope"
            eyebrow="Core Responsibilities"
            title="What this division owns"
          />
          <div className="mt-12 border-b border-white/10">
            {coreResponsibilities.map((item, i) => (
              <Reveal key={item} delay={Math.min(i * 0.05, 0.25)}>
                <div className="group flex items-baseline gap-5 border-t border-white/10 py-6 transition-colors hover:bg-white/[0.02] sm:gap-8">
                  <span className="font-mono text-xs text-brand-300/80">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="text-lg leading-relaxed text-platinum/90">{item}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Tools & Skills + Impact */}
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
                {impact}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <CinematicCTA
        media={media}
        eyebrow={`Join ${name}`}
        title={`Want to work in ${name}?`}
        description="See the people in this division or apply to be part of it."
        buttons={[
          { label: "View Division Team", href: `/team?division=${division.slug}`, variant: "primary" },
          { label: "Join the Team", href: "/join-us", variant: "secondary" },
        ]}
      />
    </>
  );
}
