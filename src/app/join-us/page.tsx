import type { Metadata } from "next";
import { ArrowRight, Calendar, Wrench, Code2, Megaphone } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { CinematicCTA } from "@/components/media/CinematicCTA";
import { Button } from "@/components/ui/Button";
import { SocialLinks } from "@/components/SocialLinks";
import { Reveal } from "@/components/Reveal";
import { site, isRecruitmentOpen } from "@/data/site";
import { pageMedia } from "@/data/media";
import { heroScrollCoverContentClassName } from "@/lib/heroScrollCover";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Join Us",
  description:
    "DRACO welcomes active UPRM students from all majors. No experience required — commitment, curiosity, and a passion for aerospace matter most.",
};

const values = [
  { num: "01", title: "Commitment", body: "Show up, follow through, and take ownership of your work." },
  { num: "02", title: "Curiosity", body: "Ask questions and stay eager to learn something new." },
  { num: "03", title: "Passion", body: "A genuine excitement for aerospace and building real things." },
  { num: "04", title: "Teamwork", body: "Collaborate across divisions toward a shared mission." },
];

const paths = [
  { icon: Wrench, label: "Engineering & Manufacturing" },
  { icon: Code2, label: "Programming & Electronics" },
  { icon: Megaphone, label: "Outreach, Media & Business" },
];

export default function JoinUsPage() {
  const open = isRecruitmentOpen();
  const { deadlineLabel } = site.recruitment;

  return (
    <>
      <PageHero
        media={pageMedia.joinUs}
        index="/ Recruitment"
        eyebrow="Join the Team"
        title="No experience required. Commitment matters most."
        // This hero carries the most copy on the site — headline, a long
        // description, AND the recruitment-status block. A step down from the
        // default hero scale is what keeps the whole thing on one screen
        // instead of riding up under the navbar.
        titleClassName="text-4xl sm:text-5xl lg:text-6xl"
        description="DRACO welcomes active UPRM students from all majors. Whether your interest is engineering, programming, manufacturing, business, outreach, or media, what matters most is your commitment, curiosity, willingness to learn, and passion for aerospace."
        bottomFade
        scrollCover
      >
        {open ? (
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <Button href={site.recruitmentForm} external variant="primary" size="lg">
              Join the Team
              <ArrowRight className="h-4 w-4" />
            </Button>
            <span className="inline-flex items-center gap-2 border border-brand-400/30 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-brand-200">
              <Calendar className="h-3.5 w-3.5" />
              Open until {deadlineLabel}
            </span>
          </div>
        ) : (
          <div className="max-w-md border-l-2 border-brand-500/60 pl-6">
            <h3 className="display-xl text-xl text-white">Applications Closed</h3>
            <p className="mt-2 text-sm text-steel">
              Recruitment for this cycle is now closed. Follow us on social media to
              hear about future recruitment cycles.
            </p>
            <SocialLinks className="mt-4" />
          </div>
        )}
      </PageHero>

      {/* What we value */}
      <section className={cn("section-y pt-20", heroScrollCoverContentClassName)}>
        <div className="container-page">
          <SectionHeader
            index="/ Mindset"
            eyebrow="What We Value"
            title="Who thrives at DRACO"
            description="You don't need to know rocketry to start. The members who grow the most bring these four things — we'll help with the rest."
          />
          <div className="mt-14 grid gap-x-12 gap-y-10 border-t border-white/10 pt-12 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.06}>
                <span className="font-mono text-sm text-brand-300/80">{v.num}</span>
                <h3 className="mt-4 display-xl text-xl text-white">{v.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-steel">{v.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Paths */}
      <section className="border-y border-white/10 bg-white/10">
        <div className="container-page grid gap-px bg-white/10 sm:grid-cols-3">
          {paths.map((p) => {
            const Icon = p.icon;
            return (
              <Reveal key={p.label} className="flex items-center gap-4 bg-ink-950 px-6 py-10">
                <Icon className="h-6 w-6 shrink-0 text-brand-300" strokeWidth={1.5} />
                <span className="display-xl text-base text-white">{p.label}</span>
              </Reveal>
            );
          })}
        </div>
      </section>

      <CinematicCTA
        media={{
          image: "/images/CTA_sections/galaxy_photo.jpg",
          alt: "A spiral galaxy in deep space",
        }}
        eyebrow={open ? `Open Until ${deadlineLabel}` : "Stay Tuned"}
        title="Ready to build rockets with us?"
        description={
          open
            ? `Applications are open until ${deadlineLabel}. Take the first step today.`
            : "Recruitment is currently closed — follow along for the next cycle."
        }
        buttons={
          open
            ? [{ label: "Join the Team", href: site.recruitmentForm, external: true, variant: "primary" }]
            : [{ label: "Contact Us", href: "/contact", variant: "primary" }]
        }
      />
    </>
  );
}
