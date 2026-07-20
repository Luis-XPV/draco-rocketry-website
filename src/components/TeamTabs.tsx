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
    <div className="flex flex-wrap justify-center gap-4 sm:gap-5">
      {members.map((m) => (
        <div
          key={`${m.name}-${m.position}`}
          className="w-[calc(50%-0.5rem)] max-w-[230px] sm:w-[calc(33.333%-0.834rem)] lg:w-[calc(25%-0.9375rem)]"
        >
          <MemberCard member={m} />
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
      {/* Tab bar */}
      <div className="relative mb-10">
        <div className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0" role="tablist" aria-label="Team groups">
          <div className="flex w-max gap-2 border-b border-white/10 pb-px sm:w-full">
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
                    "relative whitespace-nowrap px-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors",
                    isActive ? "text-white" : "text-steel hover:text-platinum",
                  )}
                >
                  {tab.label}
                  {isActive && (
                    <motion.span
                      layoutId="team-tab-underline"
                      className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-brand-400"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
        {/* Scroll affordance — fades the clipped edge of the tab strip on mobile. */}
        <span
          aria-hidden
          className="pointer-events-none absolute -right-5 bottom-0 top-0 w-12 bg-gradient-to-l from-ink-950 to-transparent sm:hidden"
        />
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
