import type { Metadata } from "next";
import { Download, Mail, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { CinematicCTA } from "@/components/media/CinematicCTA";
import { Button } from "@/components/ui/Button";
import { Reveal, RevealGroup, RevealItem } from "@/components/Reveal";
import { SponsorWall } from "@/components/SponsorWall";
import { supportAreas, sponsorBenefits } from "@/data/sponsors";
import { site, mailto } from "@/data/site";
import { pageMedia } from "@/data/media";
import { heroScrollCoverContentClassName } from "@/lib/heroScrollCover";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Sponsors",
  description:
    "Partner with DRACO to power Puerto Rico's aerospace talent. Your support funds materials, manufacturing, electronics, testing, and competition readiness.",
};

const reasons = [
  {
    num: "01",
    title: "Real aerospace engineering",
    body: "Your support directly funds the design, manufacturing, testing, and launch of high-power rockets built by students.",
  },
  {
    num: "02",
    title: "Hands-on STEM education",
    body: "DRACO turns students from every major into capable engineers — the future workforce of the aerospace industry.",
  },
  {
    num: "03",
    title: "Meaningful visibility",
    body: "Your brand appears on the rocket, our website, reports, social media, and official launch-day apparel.",
  },
  {
    num: "04",
    title: "Transparency you can trust",
    body: "We report back on exactly how your contribution was used — from materials to launch results.",
  },
];

export default function SponsorsPage() {
  return (
    <>
      <PageHero
        media={pageMedia.sponsors}
        index="/ Partnership"
        eyebrow="Partner With DRACO"
        title="Power Puerto Rico's next generation of engineers"
        // Mobile only (the sm:/lg: steps keep the full hero scale): at the
        // default 48px this headline wraps to six lines on a 375px screen and
        // pushes the block up under the navbar.
        titleClassName="text-4xl"
        description="As a non-profit, student-led team, DRACO depends on partners who believe in hands-on aerospace education. Your support keeps Puerto Rico competing on the international stage."
        bottomFade
        scrollCover
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button href={site.sponsorshipProposal} external download variant="primary" size="lg">
            <Download className="h-4 w-4" />
            Download Proposal
          </Button>
          <Button href={mailto} variant="secondary" size="lg">
            <Mail className="h-4 w-4" />
            Sponsor DRACO
          </Button>
        </div>
      </PageHero>

      {/* Why partner — editorial columns */}
      <section className={cn("section-y pt-20", heroScrollCoverContentClassName)}>
        <div className="container-page">
          <SectionHeader
            index="/ The Case"
            eyebrow="Why Partner With DRACO"
            title="An investment in talent, not just a logo"
            description="Sponsoring DRACO means investing in real engineering outcomes and the students who will carry Puerto Rico's aerospace future forward."
          />
          <div className="mt-14 grid gap-x-12 gap-y-10 border-t border-white/10 pt-12 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map((r, i) => (
              <Reveal key={r.title} delay={i * 0.06}>
                <span className="font-mono text-sm text-brand-300/80">{r.num}</span>
                <h3 className="mt-4 display-xl text-lg text-white">{r.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-steel">{r.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Where support goes — numbered list */}
      <section className="section-y border-t border-white/10 pt-20">
        <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeader
            index="/ Impact"
            eyebrow="Where Your Support Goes"
            title="Full transparency, every season"
            description="DRACO's annual program runs on a real budget. Contributions — monetary, materials, or services — fall into three clear categories."
          />
          <div className="border-b border-white/10">
            {supportAreas.map((area, i) => (
              <Reveal key={area.title} delay={i * 0.06}>
                <div className="grid grid-cols-[auto_1fr] gap-5 border-t border-white/10 py-7 sm:gap-8">
                  <span className="font-mono text-sm text-brand-300/80">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="display-xl text-xl text-white">{area.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-steel">{area.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Sponsor impact / benefits */}
      <section className="section-y border-t border-white/10 pt-20">
        <div className="container-page">
          <SectionHeader
            index="/ Recognition"
            eyebrow="Sponsor Impact"
            title="What partners receive"
            description="Detailed tiers and benefits are outlined in the full sponsorship proposal."
          />
          <RevealGroup className="mt-12 grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {sponsorBenefits.map((b) => (
              <RevealItem key={b} className="flex items-center gap-3 bg-ink-950 px-6 py-6">
                <span className="h-1.5 w-1.5 shrink-0 bg-brand-400" />
                <p className="text-sm text-platinum">{b}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Partners wall */}
      <section className="section-y border-t border-white/10 pt-20">
        <div className="container-page">
          <SectionHeader
            align="center"
            index="/ Partners"
            eyebrow="Industry Supporters & Partners"
            title="In good company"
            description="DRACO is proud to be supported by leaders across the aerospace and technology industry."
          />
          <Reveal className="mx-auto mt-12 max-w-6xl">
            <SponsorWall />
          </Reveal>
        </div>
      </section>

      <CinematicCTA
        media={{
          image: "/images/CTA_sections/webb.avif",
          alt: "The Pillars of Creation, captured by the James Webb Space Telescope",
        }}
        eyebrow="Become a Partner"
        title="Ready to join the mission?"
        description="Review the full proposal or reach out directly — we'd be glad to find a partnership that fits."
        buttons={[
          { label: "Download Proposal", href: site.sponsorshipProposal, external: true, download: true, variant: "primary" },
          { label: site.email, href: mailto, external: true, variant: "secondary" },
        ]}
      />
    </>
  );
}
