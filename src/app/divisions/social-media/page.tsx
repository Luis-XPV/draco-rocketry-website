import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { CinematicCTA } from "@/components/media/CinematicCTA";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/Button";
import { SocialLinks } from "@/components/SocialLinks";
import { socialLinks } from "@/data/social-links";
import { cn } from "@/lib/utils";
import { heroScrollCoverContentClassName } from "@/lib/heroScrollCover";

export const metadata: Metadata = {
  title: "Social Media",
  description:
    "Social Media documents DRACO's progress and tells the team's story — photography, video, branding, sponsor recognition, and the launch coverage that reaches students, sponsors, and the public.",
};

/**
 * Custom page for the Social Media division. This static route overrides the
 * generic /divisions/[slug] template (the slug is filtered out of that route's
 * generateStaticParams).
 *
 * Organized as a PIPELINE — capture → publish → reach — because this division's
 * work is the only one on the team whose output the public already sees. The
 * page's centrepiece is the real feed rather than a description of it: showing
 * the grid is more credible than any claim about content strategy, and it also
 * makes the page a live-ish artifact instead of a brochure.
 */
const IMG = "/images/divisions/social-media";

const heroBadges = ["Photography & Video", "Content Strategy", "Branding", "Sponsor Recognition"];

const capture = [
  {
    n: "01",
    title: "The camera nobody notices",
    body: "Someone is documenting while everyone else is working. Assembly bays, bench tests, three in the morning before a competition deadline — the footage that makes a launch feel earned is shot months before the launch.",
    src: `${IMG}/filming-phone.jpg`,
    alt: "Close-up of a person's hands holding a phone, filming DRACO members working on a rocket under a tent at the competition field",
    caption: "Filming the team at work · competition field",
    aspect: "aspect-[2400/1600]",
  },
  {
    n: "02",
    title: "Launch day, from inside the team",
    body: "Anyone can film a rocket leaving the rail. What Social Media has access to is the hour before it — the walk to the pad, the last checks, the faces. That perspective is not available to anyone outside the team.",
    src: `${IMG}/launch-field.jpg`,
    alt: "DRACO members walking along a dirt road at the launch field while a teammate films them, with an American flag and the range in the background",
    caption: "Walking out to the range · competition day",
    aspect: "aspect-[2400/1600]",
  },
];

const responsibilities = [
  {
    title: "Content creation, photography & video",
    body: "Capturing the build, the tests, and the launches — then cutting them into something people finish watching.",
  },
  {
    title: "Branding & visual identity",
    body: "Keeping DRACO's look consistent everywhere it appears, so the team reads as one organization.",
  },
  {
    title: "Sponsor recognition & public communication",
    body: "Making sure partners are visible to the audience their support helped build.",
  },
  {
    title: "Recruitment content",
    body: "The posts that reach a student who did not know a rocketry team existed at their university.",
  },
  {
    title: "Launch & testing documentation",
    body: "The team's visual record — the archive every future season, report, and proposal draws from.",
  },
];

const tools = [
  "Photography & videography",
  "Graphic design",
  "Content strategy",
  "Branding",
  "Social platforms",
];

const instagramUrl = socialLinks[0].href;

export default function SocialMediaPage() {
  return (
    <>
      {/* ── SECTION 1 — Hero ──────────────────────────────────────────────── */}
      <PageHero
        media={{
          image: `${IMG}/photographer.jpg`,
          alt: "A DRACO member photographing the team's rocket with a DSLR at the competition field",
        }}
        index="/ Communications Division"
        eyebrow="DRACO Division"
        title="Social Media"
        description="Telling DRACO's story through media, branding, and digital communication."
        overlayClassName="bg-black/30"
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
            eyebrow="The Team's Voice"
            title="Work nobody sees may as well not have happened"
            description="A launch lasts a few seconds. The year of design, machining, testing, and failure behind it is invisible unless somebody documents it — and for a student team, being seen is what turns work into sponsorship, recruitment, and credibility."
          />

          <Reveal delay={0.1} className="mt-14">
            <p className="mx-auto max-w-3xl border-l-2 border-brand-500/60 pl-6 text-lg leading-relaxed text-platinum/85">
              Social Media documents DRACO&apos;s progress and communicates the team&apos;s
              story to students, sponsors, alumni, industry partners, and the public. The
              division shapes how DRACO is seen — and recognizes the partners who make the
              work possible.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── SECTION 3 — Capture ───────────────────────────────────────────── */}
      <section className="section-y border-t border-white/10">
        <div className="container-page">
          <SectionHeader
            index="/ 01"
            eyebrow="Capture"
            title="Being there for the part that matters"
            description="Everything the public eventually sees exists because somebody chose to record it at the time, usually while helping with something else."
          />

          <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:gap-12">
            {capture.map((c, i) => (
              <Reveal key={c.n} delay={i * 0.08} className={cn(i === 1 && "lg:pt-16")}>
                <figure>
                  <div
                    className={cn(
                      "relative w-full overflow-hidden rounded-xl border border-white/10",
                      c.aspect,
                    )}
                  >
                    <Image
                      src={c.src}
                      alt={c.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 46vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="mt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-steel">
                    {c.caption}
                  </figcaption>
                  <h3 className="display-xl mt-5 text-xl text-white">{c.title}</h3>
                  <p className="mt-3 text-base leading-relaxed text-platinum/80">{c.body}</p>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 4 — Publish (the real feed) ───────────────────────────── */}
      <section className="section-y border-t border-white/10">
        <div className="container-page">
          <SectionHeader
            index="/ 02"
            eyebrow="Publish"
            title="The output, unedited"
            description="Competition-day countdowns, day-by-day coverage from the field, recruitment campaigns, and sponsor recognition — a season of the team's feed as it was actually published."
          />

          <div className="mt-14 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-16">
            <Reveal>
              <figure>
                <div className="relative aspect-[2400/2396] w-full overflow-hidden rounded-xl border border-white/10 bg-ink-950">
                  <Image
                    src={`${IMG}/instagram-grid.jpg`}
                    alt="A grid of twelve DRACO Instagram posts, including a T-minus countdown series, day-by-day NASA USLI 2026 coverage, a recruitment announcement, and an internships post"
                    fill
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-steel">
                  @draco.uprm · published feed
                </figcaption>
              </figure>
            </Reveal>

            <Reveal delay={0.08}>
              <h3 className="display-xl text-2xl text-white sm:text-3xl">
                A feed is a schedule, not a scrapbook
              </h3>
              <p className="mt-5 text-base leading-relaxed text-platinum/80">
                Look at the grid and the structure is visible: a countdown series that
                builds toward launch day, numbered daily coverage from competition, a
                recruitment push timed to the start of the cycle. Each of those is planned
                weeks ahead and shot against a deadline.
              </p>
              <p className="mt-5 text-base leading-relaxed text-steel">
                That planning is the division&apos;s real product. The photographs are the
                easy part.
              </p>
              <div className="mt-9">
                <Button href={instagramUrl} external variant="secondary" size="lg">
                  Open the Feed
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── SECTION 5 — Reach ─────────────────────────────────────────────── */}
      <section className="section-y border-t border-white/10">
        <div className="container-page">
          <SectionHeader
            index="/ 03"
            eyebrow="Reach"
            title="Who this is actually for"
            description="Four audiences, one feed. Every post is aimed at at least one of them."
          />

          <div className="mt-14 grid gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                who: "Prospective members",
                why: "Students who did not know UPRM had a rocketry team. Most of them find out here first.",
              },
              {
                who: "Sponsors & partners",
                why: "Visible recognition for the companies whose support paid for what is in the frame.",
              },
              {
                who: "Alumni & industry",
                why: "The people who left the team, and the ones who might hire the people still on it.",
              },
              {
                who: "Puerto Rico",
                why: "Evidence that competitive aerospace engineering is happening on the island, by students from it.",
              },
            ].map((a, i) => (
              <Reveal key={a.who} delay={Math.min(i * 0.05, 0.2)}>
                <div className="h-full bg-ink-950 p-7 transition-colors hover:bg-white/[0.03]">
                  <p className="label-violet">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="display-xl mt-4 text-lg text-white">{a.who}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-steel">{a.why}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1} className="mt-14">
            <div className="flex flex-col items-start gap-6 border border-white/10 bg-white/[0.02] p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
              <div>
                <p className="label">Follow the team</p>
                <p className="mt-3 text-base leading-relaxed text-platinum/80">
                  Everything this division builds ends up in one of these three places.
                </p>
              </div>
              <SocialLinks />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── SECTION 6 — Core responsibilities ─────────────────────────────── */}
      <section className="section-y border-t border-white/10">
        <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeader
            index="/ Scope"
            eyebrow="Core Responsibilities"
            title="What Social Media owns"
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
              <p className="mt-8 text-sm leading-relaxed text-steel">
                No engineering background required — but a camera, an eye, and the
                discipline to publish on schedule go further here than any of it.
              </p>
            </Reveal>
          </div>

          <div>
            <SectionHeader index="/ Why It Matters" eyebrow="Impact on DRACO" title="The bottom line" />
            <Reveal className="mt-8">
              <p className="border-l-2 border-brand-500/60 pl-6 text-xl leading-relaxed text-platinum/90">
                Social Media is DRACO&apos;s voice. Its work drives recruitment, sponsor
                visibility, and the public credibility that a serious aerospace team
                depends on.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── SECTION 8 — Closing ───────────────────────────────────────────── */}
      <CinematicCTA
        eyebrow="/ Join Social Media"
        title="Somebody Has To Be Holding the Camera"
        description="Photography, video, design, and content strategy for a team doing things worth recording. If that is your discipline, DRACO needs it as much as it needs engineers."
        buttons={[
          {
            label: "Meet the Social Media Team",
            href: "/team?division=social-media",
            variant: "primary",
          },
          { label: "Join the Team", href: "/join-us", variant: "secondary" },
        ]}
      />
    </>
  );
}
