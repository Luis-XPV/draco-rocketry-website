import type { Metadata } from "next";
import { Mail, ArrowRight, ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CinematicCTA } from "@/components/media/CinematicCTA";
import { Button } from "@/components/ui/Button";
import { SocialLinks } from "@/components/SocialLinks";
import { Reveal } from "@/components/Reveal";
import { site, mailto } from "@/data/site";
import { pageMedia } from "@/data/media";
import { heroScrollCoverContentClassName } from "@/lib/heroScrollCover";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with DRACO — for sponsorships, student recruitment, or general inquiries.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        media={pageMedia.contact}
        index="/ Get in Touch"
        eyebrow="Contact"
        title="Let's talk"
        description="However you'd like to connect with DRACO — as a partner, a future member, or a friend of the team — here's how to reach us."
        bottomFade
        scrollCover
      />

      {/* Intent columns — same elevated-card treatment as About's Mission/Vision/Philosophy */}
      <section className={cn("section-y pt-20", heroScrollCoverContentClassName)}>
        <div className="container-page grid gap-5 sm:gap-6 lg:grid-cols-3">
          {/* Sponsors */}
          <Reveal className="flex flex-col border border-white/10 bg-ink-800 p-8 transition-colors duration-300 hover:border-white/20 sm:p-10">
            <span className="label-violet">/ 01</span>
            <h2 className="mt-5 display-xl text-2xl text-white">For Sponsors</h2>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-steel">
              Interested in supporting Puerto Rico&apos;s aerospace talent? We&apos;d
              love to find a partnership that fits your goals.
            </p>
            <div className="mt-7 flex flex-col gap-2.5">
              <Button href={mailto} variant="primary" size="sm">
                <Mail className="h-4 w-4" />
                Email Us
              </Button>
              <Button href="/sponsors" variant="ghost" size="sm" className="justify-start px-0 text-brand-300">
                Sponsorship info
                <ArrowUpRight className="h-4 w-4" />
              </Button>
            </div>
          </Reveal>

          {/* Students */}
          <Reveal
            delay={0.06}
            className="flex flex-col border border-white/10 bg-ink-800 p-8 transition-colors duration-300 hover:border-white/20 sm:p-10"
          >
            <span className="label-violet">/ 02</span>
            <h2 className="mt-5 display-xl text-2xl text-white">For Students</h2>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-steel">
              Want to join? Any active UPRM student is welcome — no experience
              required. Start with our recruitment form.
            </p>
            <div className="mt-7 flex flex-col gap-2.5">
              <Button href={site.recruitmentForm} external variant="primary" size="sm">
                Apply Now
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button href="/join-us" variant="ghost" size="sm" className="justify-start px-0 text-brand-300">
                About joining
                <ArrowUpRight className="h-4 w-4" />
              </Button>
            </div>
          </Reveal>

          {/* General */}
          <Reveal
            delay={0.12}
            className="flex flex-col border border-white/10 bg-ink-800 p-8 transition-colors duration-300 hover:border-white/20 sm:p-10"
          >
            <span className="label-violet">/ 03</span>
            <h2 className="mt-5 display-xl text-2xl text-white">General Inquiries</h2>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-steel">
              Questions, media requests, or just want to say hello? Reach out by
              email or connect with us on social media.
            </p>
            <div className="mt-7 flex flex-col gap-5">
              <Button href={mailto} variant="secondary" size="sm">
                <Mail className="h-4 w-4" />
                {site.email}
              </Button>
              <SocialLinks />
            </div>
          </Reveal>
        </div>
      </section>

      <CinematicCTA
        media={{
          image: "/images/CTA_sections/best-space-photos-nasa-2014-027.jpg",
          alt: "A star-forming nebula in deep space",
        }}
        eyebrow="One Inbox for Everything DRACO"
        title={site.email}
        titleClassName="max-w-none whitespace-nowrap text-2xl sm:text-4xl lg:text-5xl"
        buttons={[{ label: "Email Us", href: mailto, external: true, variant: "primary" }]}
      />
    </>
  );
}
