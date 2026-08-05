import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { CinematicCTA } from "@/components/media/CinematicCTA";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { site, mailto } from "@/data/site";
import { heroScrollCoverContentClassName } from "@/lib/heroScrollCover";

export const metadata: Metadata = {
  title: "Business",
  description:
    "The Business division builds the partnerships, funding strategy, and operational foundation that let DRACO's engineering work move forward — sponsorship, fundraising, budgeting, and industry-facing communication.",
};

/**
 * Custom page for the Business division. This static route overrides the
 * generic /divisions/[slug] template (the slug is filtered out of that route's
 * generateStaticParams).
 *
 * Written for TWO audiences at once, which is what makes it different from the
 * technical division pages: a prospective member deciding whether a non-
 * engineering role on a rocketry team is real work, and a prospective sponsor
 * deciding whether this team is worth backing. The funding-channels section
 * exists for the second reader; it is the only place on the site that explains
 * where the money actually comes from.
 *
 * Per AGENTS.md, no sponsorship tier prices appear here — the proposal PDF is
 * the source for those.
 */
const IMG = "/images/divisions/business";

const heroBadges = ["Sponsorship & Partnerships", "Fundraising", "Budget & Resources", "Industry Relations"];

const channels = [
  {
    n: "01",
    title: "Industry sponsorship",
    body: "Direct partnerships with companies that fund materials, motors, travel, and manufacturing. Business owns the outreach, the proposal, and the relationship afterwards — sponsors are kept informed, not just invoiced.",
  },
  {
    n: "02",
    title: "Competition & grant awards",
    body: "Recognition that comes with funding attached. Preparing a submission, presenting to a panel, and representing the team well is Business work as much as it is engineering work.",
  },
  {
    n: "03",
    title: "Team-run fundraising",
    body: "Campus sales and events run by the members themselves. Unglamorous, immediate, and the source that carries the team through the parts of the year when nothing else has landed yet.",
  },
];

const responsibilities = [
  {
    title: "Sponsorship outreach & communication",
    body: "Finding the right companies, making the case, and keeping the conversation going after the first yes.",
  },
  {
    title: "Fundraising planning",
    body: "Building a funding calendar that matches when the team actually needs to buy things.",
  },
  {
    title: "Budget & resource coordination",
    body: "Tracking what has been committed, what has been spent, and what each division still needs.",
  },
  {
    title: "Partnership development",
    body: "Turning one-season sponsors into long-term industry relationships.",
  },
  {
    title: "Support for sponsor-facing materials",
    body: "The proposal, the recognition, and the reporting that make a partnership worth renewing.",
  },
  {
    title: "Event & logistics support",
    body: "Travel, competition logistics, and the coordination that gets people and hardware to the field.",
  },
  {
    title: "Long-term team sustainability",
    body: "Making sure the team that graduates hands over a funded program, not a fundraising problem.",
  },
];

const tools = [
  "Communication & sponsor relations",
  "Budgeting",
  "Proposal writing",
  "Public speaking",
  "Project coordination",
  "Event planning & networking",
];

export default function BusinessPage() {
  return (
    <>
      {/* ── SECTION 1 — Hero ──────────────────────────────────────────────── */}
      <PageHero
        media={{
          image: `${IMG}/award-space-summit.jpg`,
          alt: "DRACO members receiving an oversized award cheque on stage at the Caribbean Space Summit",
        }}
        index="/ Communications Division"
        eyebrow="DRACO Division"
        title="Business"
        description="Building the partnerships, funding strategy, and operational foundation that allow DRACO's engineering work to move forward."
        titleClassName="text-5xl sm:text-6xl lg:text-7xl"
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
            eyebrow="The Foundation"
            title="A rocket is also a budget"
            />
          <Reveal delay={0.05}>
            <p className="border-l-2 border-brand-500/60 pl-6 text-lg leading-relaxed text-platinum/85 sm:text-xl">
              Carbon fiber, motors, avionics, machining time, and a flight to the
              competition field all have to be paid for before a single design decision
              matters. Business manages sponsor relations, fundraising, budget
              coordination, and external partnerships — connecting the team&apos;s
              technical ambitions to the resources needed to reach them.
            </p>
            <p className="mt-6 pl-6 text-base leading-relaxed text-steel">
              It is the division that makes the difference between a good design and a
              vehicle that actually gets built.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── SECTION 3 — Funding channels ──────────────────────────────────── */}
      <section className="section-y border-t border-white/10">
        <div className="container-page">
          <SectionHeader
            index="/ Model"
            eyebrow="Three Funding Channels"
            title="Where the season gets paid for"
            description="No single source funds a competition season. Business runs all three in parallel, on different timelines, so a gap in one does not stop the build."
          />

          <div className="mt-14 grid gap-px overflow-hidden border border-white/10 bg-white/10 lg:grid-cols-3">
            {channels.map((c, i) => (
              <Reveal key={c.n} delay={Math.min(i * 0.06, 0.2)}>
                <div className="h-full bg-ink-950 p-8 transition-colors hover:bg-white/[0.03] sm:p-9">
                  <span className="font-mono text-xs text-brand-300">{c.n}</span>
                  <h3 className="display-xl mt-5 text-xl text-white">{c.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-steel">{c.body}</p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Channel 02 in practice — a real result, not just a category. */}
          <Reveal delay={0.1} className="mt-10">
            <figure className="grid gap-8 border border-white/10 bg-white/[0.02] p-6 sm:p-8 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-12">
              <div className="relative aspect-[2400/1584] w-full overflow-hidden rounded-xl">
                <Image
                  src={`${IMG}/award-space-summit.jpg`}
                  alt="DRACO members on stage with representatives from the Puerto Rico Space Foundation, holding an oversized second-place award cheque at the Caribbean Space Summit"
                  fill
                  sizes="(max-width: 1024px) 100vw, 46vw"
                  className="object-cover"
                />
              </div>
              <figcaption>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-300">
                  Channel 02, in practice
                </span>
                <p className="mt-4 text-lg leading-relaxed text-platinum/90">
                  Second place at the Caribbean Space Summit, awarded by the Puerto Rico
                  Space Foundation — funding that came directly from representing the team
                  well in front of a panel, not from a cold outreach email.
                </p>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* ── SECTION 4 — Recognition (award) ───────────────────────────────── */}
      <section className="section-y border-t border-white/10">
        <div className="container-page grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="label-violet">/ 01</span>
              <span className="h-px w-8 bg-brand-400/50" />
              <span className="label">Self-funded</span>
            </div>
            <h2 className="display-xl mt-5 text-3xl text-white sm:text-4xl">
              The money the team raises itself
            </h2>
            <p className="mt-6 text-base leading-relaxed text-platinum/80">
              Sponsorship arrives on its own schedule; parts have to be bought on the
              build&apos;s. Team-run sales cover that gap — planned, staffed, and run by
              members between classes, with every dollar going straight into the season.
            </p>
            <p className="mt-5 text-base leading-relaxed text-steel">
              It is the least glamorous funding channel and the most dependable one,
              because it is the only one the team controls entirely.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <figure>
              <div className="relative aspect-[2400/1584] w-full overflow-hidden rounded-xl border border-white/10">
                <Image
                  src={`${IMG}/fundraiser-pizza.jpg`}
                  alt="Five DRACO members standing behind a table stacked with pizza boxes and bags of coffee during a campus fundraiser"
                  fill
                  sizes="(max-width: 1024px) 100vw, 46vw"
                  className="object-cover object-center"
                />
              </div>
              <figcaption className="mt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-steel">
                Campus fundraiser · run by the members themselves
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* ── SECTION 5 — On campus ─────────────────────────────────────────── */}
      <section className="section-y border-t border-white/10">
        <div className="container-page">
          <SectionHeader
            index="/ 02"
            eyebrow="On Campus"
            title="Being visible where the team lives"
            description="Before anyone sponsors DRACO or joins it, they have to have heard of it. Business owns the team's presence at UPRM."
          />

          <div className="mt-12 grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-16">
            <Reveal>
              <figure>
                <div className="relative aspect-[1437/1415] w-full overflow-hidden rounded-xl border border-white/10">
                  <Image
                    src={`${IMG}/business.jpg`}
                    alt="Three DRACO members posing on the UPRM campus holding LEGO NASA rocket sets beside a rocket sculpture"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-steel">
                  Campus presence · UPRM
                </figcaption>
              </figure>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="text-base leading-relaxed text-platinum/80">
                Getting a few hundred students to care on an ordinary Tuesday is a
                different skill from writing a sponsorship proposal — and both land in this
                division.
              </p>
              <p className="mt-5 text-base leading-relaxed text-platinum/80">
                That visibility compounds. Campus presence is where future members first
                encounter the team, where the university sees what its students are
                building, and where a local partner first hears the name.
              </p>
              <p className="mt-8 border-l-2 border-brand-500/60 pl-6 text-base leading-relaxed text-steel">
                Business does not sit apart from the engineering. It is the reason there is
                engineering to do.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── SECTION 6 — Sponsor CTA band ──────────────────────────────────── */}
      <section className="section-y border-t border-white/10">
        <div className="container-page">
          <Reveal>
            <div className="border border-white/10 bg-white/[0.02] p-8 sm:p-12">
              <p className="label-violet">/ For Companies</p>
              <h2 className="display-xl mt-5 max-w-2xl text-2xl text-white sm:text-3xl">
                Interested in supporting the team?
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-platinum/80">
                The sponsorship proposal covers what DRACO does, what partnership looks
                like, and how support is recognized. Business handles every conversation
                from first contact onward.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Button href="/sponsors" variant="primary" size="lg" className="w-full sm:w-auto">
                  See Sponsorship
                </Button>
                <Button
                  href={site.sponsorshipProposal}
                  download
                  variant="secondary"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  Download the Proposal
                </Button>
                <Button href={mailto} external variant="outline" size="lg" className="w-full sm:w-auto">
                  Email the Team
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── SECTION 7 — Core responsibilities ─────────────────────────────── */}
      <section className="section-y border-t border-white/10">
        <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeader
            index="/ Scope"
            eyebrow="Core Responsibilities"
            title="What Business owns"
          />
          <div className="border-b border-white/10">
            {responsibilities.map((r, i) => (
              <Reveal key={r.title} delay={Math.min(i * 0.04, 0.24)}>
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

      {/* ── SECTION 8 — Stack + impact ────────────────────────────────────── */}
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
                No engineering background required. Business is one of the clearest paths
                onto the team for students in administration, communications, economics, or
                any major where persuading people is the core skill.
              </p>
            </Reveal>
          </div>

          <div>
            <SectionHeader index="/ Why It Matters" eyebrow="Impact on DRACO" title="The bottom line" />
            <Reveal className="mt-8">
              <p className="border-l-2 border-brand-500/60 pl-6 text-xl leading-relaxed text-platinum/90">
                Business transforms technical goals into executable projects — securing
                resources, strengthening industry relationships, and supporting the
                financial and operational planning the whole team depends on.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── SECTION 9 — Closing ───────────────────────────────────────────── */}
      <CinematicCTA
        eyebrow="/ Join Business"
        title="Every Launch Starts With a Yes"
        description="If you want to build partnerships, run a budget, and represent a serious aerospace team to industry, Business is where that work happens."
        buttons={[
          { label: "Meet the Business Team", href: "/team?division=business", variant: "primary" },
          { label: "Join the Team", href: "/join-us", variant: "secondary" },
        ]}
      />
    </>
  );
}
