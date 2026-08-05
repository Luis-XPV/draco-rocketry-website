"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import {
  team,
  executiveLeadership,
  systemsEngineers,
  technicalDivisionLeadership,
  operationsLeadership,
  getDivisionMembers,
} from "@/data/team";
import { divisions } from "@/data/divisions";
import { MemberCard } from "@/components/cards/MemberCard";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";

type TabKey = "leadership" | string;

const tabs: { key: TabKey; label: string }[] = [
  { key: "leadership", label: "Leadership Team" },
  ...divisions.map((d) => ({ key: d.slug, label: d.name })),
];

function MemberGrid({ members }: { members: typeof team }) {
  if (members.length === 0) {
    return (
      <p className="rounded-2xl border border-dashed border-white/10 p-8 text-center text-sm text-steel">
        Roster coming soon.
      </p>
    );
  }
  return (
    <div className="flex flex-wrap justify-center gap-x-6 gap-y-10">
      {members.map((m, i) => (
        <div
          key={`${m.name}-${m.position}`}
          className="w-[calc(50%-0.75rem)] max-w-[270px] sm:w-[calc(33.333%-1rem)] lg:w-[calc(25%-1.125rem)]"
        >
          {/* Photo slides up 30% of its own height while fading in as it
              scrolls into view — same mechanism as every other Reveal on
              the site, just with a taller, more deliberate slide distance
              (percentage, not a fixed px) to read as a distinct "team
              photo" entrance rather than the site's usual subtle text
              reveal. Delay capped so a long roster's last row doesn't wait
              a full second to appear. */}
          <Reveal y="30%" delay={Math.min(i * 0.05, 0.3)} className="block w-full">
            <MemberCard member={m} />
          </Reveal>
        </div>
      ))}
    </div>
  );
}

function SubHeading({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-6 flex items-center justify-center gap-3">
      <span className="h-px w-6 bg-brand-400/60" />
      <h3 className="label text-center">{children}</h3>
      <span className="h-px w-6 bg-brand-400/60" />
    </div>
  );
}

export function TeamTabs() {
  // Read directly from the server, so the full roster server-renders with no
  // loading state. Deep links from division pages (/team?division=<slug>)
  // switch tabs right after hydration instead of suspending the whole page.
  const [active, setActive] = useState<TabKey>("leadership");

  useEffect(() => {
    const initial = new URLSearchParams(window.location.search).get("division");
    if (initial && tabs.some((t) => t.key === initial)) setActive(initial);
  }, []);

  const activeDivision = divisions.find((d) => d.slug === active);

  return (
    <div>
      {/* Division selector — a grid, not a scrolling/wrapping tab strip, so
          all 10 groups are visible and one tap away at every width. No
          icons: just the bordered chip, filled/lit when active. Extra
          bottom margin (mb-16) gives real breathing room before the title
          or "Executive Leadership" subheading that follows. */}
      <div
        role="tablist"
        aria-label="Team groups"
        className="mb-16 grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-5"
      >
        {tabs.map((tab) => {
          const isActive = active === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              id={`team-tab-${tab.key}`}
              aria-selected={isActive}
              aria-controls="team-tabpanel"
              onClick={() => setActive(tab.key)}
              className={cn(
                "border px-3 py-3.5 text-center font-mono text-[11px] uppercase tracking-[0.1em] transition-colors duration-200",
                isActive
                  ? "border-brand-400/50 bg-brand-500/10 text-white"
                  : "border-white/10 text-steel hover:border-white/25 hover:bg-white/[0.03] hover:text-platinum",
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Content */}
      <motion.div
        key={active}
        role="tabpanel"
        id="team-tabpanel"
        aria-labelledby={`team-tab-${active}`}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.21, 0.47, 0.32, 0.98] }}
      >
        {active === "leadership" ? (
          <div className="space-y-14">
            <section>
              <SubHeading>Executive Leadership</SubHeading>
              <MemberGrid members={executiveLeadership} />
            </section>
            <section>
              <SubHeading>Systems Integration</SubHeading>
              <MemberGrid members={systemsEngineers} />
            </section>
            <section>
              <SubHeading>Technical Division Leadership</SubHeading>
              <MemberGrid members={technicalDivisionLeadership} />
            </section>
            <section>
              <SubHeading>Operations, Outreach &amp; Support Leadership</SubHeading>
              <MemberGrid members={operationsLeadership} />
            </section>
          </div>
        ) : (
          activeDivision && (
            <div className="space-y-12">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div className="max-w-xl">
                  <h2 className="display-xl text-3xl text-white">{activeDivision.name}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-steel">
                    {activeDivision.summary}
                  </p>
                </div>
                <Link
                  href={`/divisions/${activeDivision.slug}`}
                  className="inline-flex shrink-0 items-center gap-2 rounded-sm border border-brand-400/40 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-lavender transition-colors hover:border-brand-400 hover:bg-brand-500/10"
                >
                  Learn More
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <section>
                <SubHeading>Division Leadership</SubHeading>
                <MemberGrid members={getDivisionMembers(activeDivision.slug).leads} />
              </section>

              <section>
                <SubHeading>Division Members</SubHeading>
                <MemberGrid members={getDivisionMembers(activeDivision.slug).members} />
              </section>
            </div>
          )
        )}
      </motion.div>
    </div>
  );
}
