"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * DRACO Organizational Diagram (Scene: "How DRACO is organized" on /about).
 *
 * Inline SVG — no rasterized image, no static asset. The layout is hand-tuned
 * to an aerospace-systems aesthetic: dark background, thin violet connector
 * runs, sharp rectangular nodes with a hairline brand stripe on every
 * coordination role. Entrance animation respects `prefers-reduced-motion`.
 *
 *                       ┌──────────┐ ⇄ ┌────────────┐
 *                       │ CAPTAIN  │   │ CO-CAPTAIN │
 *                       └────┬─────┘   └────┬───────┘
 *                            └────────┬─────┘
 *      ┌───────────────┬──────────────┴──────────────┬───────────────┐
 *      ▼               ▼                             ▼               ▼
 *  SYSTEMS ENG.     SAFETY                       TREASURER       PUBLIC REL.
 *      │                                             │               │
 *  ┌───┴───┬───┬───┬───┐                              │           ┌───┴───┐
 *  LV  FP  RC  AB  PL                              BUSINESS      OUT.  SOCIAL
 */

interface OrgNode {
  id: string;
  label: string | readonly string[];
  x: number;
  y: number;
  w: number;
  h: number;
}

// ── Layout constants ────────────────────────────────────────────────────────
// Symmetric layout: viewBox center 550 doubles as
//   (a) Captain ⇄ Co-Captain midpoint (leadership centered horizontally)
//   (b) midpoint of the 4 primary coordination nodes (equal 106px gap between
//       every adjacent SE / Safety / Treasurer / PR box).
const VIEWBOX = { w: 1100, h: 396 } as const;
const BUS_Y = 150;
const SUB_BUS_Y = 282;

const LEADER_MID_X = 550; // viewBox center → Captain+Co-Captain visually centered
const COUPLING_Y = 61;
const CAPTAIN_RIGHT_X = 540;
const COCAPTAIN_LEFT_X = 560;

const SE_CENTER_X = 196;
const SAFETY_CENTER_X = 432;
const TREASURER_CENTER_X = 668;
const PR_CENTER_X = 904;
// SE→Safety→Treasurer→PR centers: 196, 432, 668, 904 (Δ = 236, equal).
// Primary widths = 130, so edge-to-edge gap = 236 − 130 = 106 px on all sides.

const SE_LEAF_CENTERS = [40, 118, 196, 274, 352] as const;
const PR_LEAF_CENTERS = [865, 943] as const;

const LEADERSHIP: readonly OrgNode[] = [
  { id: "captain", label: "Captain", x: 320, y: 30, w: 220, h: 62 },
  { id: "co-captain", label: "Co-Captain", x: 560, y: 30, w: 220, h: 62 },
] as const;

const PRIMARY: readonly OrgNode[] = [
  { id: "systems", label: ["SYSTEMS", "ENGINEERS"], x: 131, y: 170, w: 130, h: 62 },
  { id: "safety", label: "SAFETY", x: 367, y: 170, w: 130, h: 62 },
  { id: "treasurer", label: "TREASURER", x: 603, y: 170, w: 130, h: 62 },
  { id: "pr", label: ["PUBLIC", "RELATIONS"], x: 839, y: 170, w: 130, h: 62 },
] as const;

const DIVISIONS: readonly OrgNode[] = [
  // Systems Engineers branch — 5 technical divisions in a single row.
  { id: "lv", label: ["LAUNCH", "VEHICLE"], x: 5, y: 310, w: 70, h: 56 },
  { id: "fp", label: ["FLIGHT", "PERFORMANCE"], x: 83, y: 310, w: 70, h: 56 },
  { id: "rc", label: "RECOVERY", x: 161, y: 310, w: 70, h: 56 },
  { id: "ab", label: "AIRBRAKES", x: 239, y: 310, w: 70, h: 56 },
  { id: "pl", label: "PAYLOAD", x: 317, y: 310, w: 70, h: 56 },
  // Treasurer branch
  { id: "business", label: "BUSINESS", x: 633, y: 310, w: 70, h: 56 },
  // Public Relations branch
  { id: "outreach", label: "OUTREACH", x: 830, y: 310, w: 70, h: 56 },
  { id: "social", label: ["SOCIAL", "MEDIA"], x: 908, y: 310, w: 70, h: 56 },
] as const;

// All connector segments listed top-down so the draw-in cascade reads as
// "leadership → bus → primary → branches → leaves".
// ── Mobile vertical-tree layout ─────────────────────────────────────────────
// Desktop is too wide for sub-1024px screens, so mobile gets its own SVG:
// Captain ⇄ Co-Captain on top → vertical column spine on the LEFT → each
// primary (SE, Safety, Treasurer, PR) sits on the spine → children indent to
// the right as a tree-style list. Fits cleanly inside 380px viewports.

const MOBILE_VIEWBOX = { w: 380, h: 510 } as const;
const MOBILE_LEADER_MID_X = 190;
const MOBILE_CAPTAIN_RIGHT_X = 180;
const MOBILE_COCAPTAIN_LEFT_X = 200;
const MOBILE_COUPLING_Y = 39;
const MOBILE_COLUMN_X = 20;
// Primary box right edge — anchors the sub-spine that fans out to children.
const MOBILE_PRIMARY_RIGHT_X = 160;
const MOBILE_CHILD_LEFT_X = 180;

// Primary vertical positions on mobile (mid-y of each box).
// SE is vertically centered on its 5 children (= same mid-y as RECOVERY).
// PR is vertically centered on its 2 children (= midpoint of Outreach +
// Social Media). Safety / Treasurer keep their straightforward positions.
const MOBILE_SE_MID_Y = 200; // RECOVERY mid (the middle of 5 SE children)
const MOBILE_SAFETY_MID_Y = 309;
const MOBILE_TREASURER_MID_Y = 369;
const MOBILE_PR_MID_Y = 456; // midpoint of Outreach (441) + Social Media (471)

const MOBILE_LEADERSHIP: readonly OrgNode[] = [
  { id: "m-captain", label: "Captain", x: 70, y: 20, w: 110, h: 38 },
  { id: "m-co-captain", label: "Co-Captain", x: 200, y: 20, w: 110, h: 38 },
] as const;

const MOBILE_PRIMARY: readonly OrgNode[] = [
  // SYSTEMS ENGINEERS box centered on RECOVERY (mid-y 200).
  { id: "m-systems", label: ["SYSTEMS", "ENGINEERS"], x: 40, y: 181, w: 120, h: 38 },
  { id: "m-safety", label: "SAFETY", x: 40, y: 290, w: 120, h: 38 },
  { id: "m-treasurer", label: "TREASURER", x: 40, y: 350, w: 120, h: 38 },
  // PUBLIC RELATIONS box centered between Outreach and Social Media (mid-y 456).
  { id: "m-pr", label: ["PUBLIC", "RELATIONS"], x: 40, y: 437, w: 120, h: 38 },
] as const;

const MOBILE_DIVISIONS: readonly OrgNode[] = [
  // Systems Engineers branch — 5 children stacked vertically to the right
  { id: "m-lv", label: "LAUNCH VEHICLE", x: 180, y: 135, w: 140, h: 22 },
  { id: "m-fp", label: "FLIGHT PERFORMANCE", x: 180, y: 162, w: 140, h: 22 },
  { id: "m-rc", label: "RECOVERY", x: 180, y: 189, w: 140, h: 22 },
  { id: "m-ab", label: "AIRBRAKES", x: 180, y: 216, w: 140, h: 22 },
  { id: "m-pl", label: "PAYLOAD", x: 180, y: 243, w: 140, h: 22 },
  // Treasurer branch — aligned with Treasurer mid-y for a clean direct link
  { id: "m-business", label: "BUSINESS", x: 180, y: 358, w: 140, h: 22 },
  // Public Relations branch — 2 children stacked
  { id: "m-outreach", label: "OUTREACH", x: 180, y: 430, w: 140, h: 22 },
  { id: "m-social", label: "SOCIAL MEDIA", x: 180, y: 460, w: 140, h: 22 },
] as const;

const MOBILE_CONNECTORS: readonly string[] = [
  // Coupling between Captain and Co-Captain
  `M ${MOBILE_CAPTAIN_RIGHT_X} ${MOBILE_COUPLING_Y} L ${MOBILE_COCAPTAIN_LEFT_X} ${MOBILE_COUPLING_Y}`,
  // Leadership → column spine (down + over + down)
  `M ${MOBILE_LEADER_MID_X} 58 L ${MOBILE_LEADER_MID_X} 75 L ${MOBILE_COLUMN_X} 75 L ${MOBILE_COLUMN_X} ${MOBILE_PR_MID_Y}`,
  // Column → primary stubs
  `M ${MOBILE_COLUMN_X} ${MOBILE_SE_MID_Y} L 40 ${MOBILE_SE_MID_Y}`,
  `M ${MOBILE_COLUMN_X} ${MOBILE_SAFETY_MID_Y} L 40 ${MOBILE_SAFETY_MID_Y}`,
  `M ${MOBILE_COLUMN_X} ${MOBILE_TREASURER_MID_Y} L 40 ${MOBILE_TREASURER_MID_Y}`,
  `M ${MOBILE_COLUMN_X} ${MOBILE_PR_MID_Y} L 40 ${MOBILE_PR_MID_Y}`,
  // SE sub-spine spans the full child column (LV mid 146 → PL mid 254),
  // passing through SE primary right edge at y=200 (= SE mid = RC mid).
  `M ${MOBILE_PRIMARY_RIGHT_X} 146 L ${MOBILE_PRIMARY_RIGHT_X} 254`,
  `M ${MOBILE_PRIMARY_RIGHT_X} 146 L ${MOBILE_CHILD_LEFT_X} 146`,
  `M ${MOBILE_PRIMARY_RIGHT_X} 173 L ${MOBILE_CHILD_LEFT_X} 173`,
  `M ${MOBILE_PRIMARY_RIGHT_X} 200 L ${MOBILE_CHILD_LEFT_X} 200`,
  `M ${MOBILE_PRIMARY_RIGHT_X} 227 L ${MOBILE_CHILD_LEFT_X} 227`,
  `M ${MOBILE_PRIMARY_RIGHT_X} 254 L ${MOBILE_CHILD_LEFT_X} 254`,
  // Treasurer → Business (direct horizontal connector at shared mid-y)
  `M ${MOBILE_PRIMARY_RIGHT_X} ${MOBILE_TREASURER_MID_Y} L ${MOBILE_CHILD_LEFT_X} ${MOBILE_TREASURER_MID_Y}`,
  // PR sub-spine spans Outreach mid (441) to Social Media mid (471),
  // passing through PR primary right edge at y=456 (= PR mid = midpoint).
  `M ${MOBILE_PRIMARY_RIGHT_X} 441 L ${MOBILE_PRIMARY_RIGHT_X} 471`,
  `M ${MOBILE_PRIMARY_RIGHT_X} 441 L ${MOBILE_CHILD_LEFT_X} 441`,
  `M ${MOBILE_PRIMARY_RIGHT_X} 471 L ${MOBILE_CHILD_LEFT_X} 471`,
] as const;

const CONNECTORS: readonly string[] = [
  // Leadership ↔ leadership coupling (drawn as a straight bar; arrowheads
  // overlaid as separate elements so the line can `pathLength`-animate).
  `M ${CAPTAIN_RIGHT_X} ${COUPLING_Y} L ${COCAPTAIN_LEFT_X} ${COUPLING_Y}`,
  // Leadership → bus vertical
  `M ${LEADER_MID_X} 92 L ${LEADER_MID_X} ${BUS_Y}`,
  // Horizontal bus across the four primary roles
  `M ${SE_CENTER_X} ${BUS_Y} L ${PR_CENTER_X} ${BUS_Y}`,
  // Bus → primary verticals
  `M ${SE_CENTER_X} ${BUS_Y} L ${SE_CENTER_X} 170`,
  `M ${SAFETY_CENTER_X} ${BUS_Y} L ${SAFETY_CENTER_X} 170`,
  `M ${TREASURER_CENTER_X} ${BUS_Y} L ${TREASURER_CENTER_X} 170`,
  `M ${PR_CENTER_X} ${BUS_Y} L ${PR_CENTER_X} 170`,
  // Systems Engineers branch — stem to sub-bus, sub-bus, 5 leaf drops
  `M ${SE_CENTER_X} 232 L ${SE_CENTER_X} ${SUB_BUS_Y}`,
  `M ${SE_LEAF_CENTERS[0]} ${SUB_BUS_Y} L ${SE_LEAF_CENTERS[4]} ${SUB_BUS_Y}`,
  ...SE_LEAF_CENTERS.map((cx) => `M ${cx} ${SUB_BUS_Y} L ${cx} 310`),
  // Treasurer → Business
  `M ${TREASURER_CENTER_X} 232 L ${TREASURER_CENTER_X} 310`,
  // Public Relations branch — stem, sub-bus, 2 leaf drops
  `M ${PR_CENTER_X} 232 L ${PR_CENTER_X} ${SUB_BUS_Y}`,
  `M ${PR_LEAF_CENTERS[0]} ${SUB_BUS_Y} L ${PR_LEAF_CENTERS[1]} ${SUB_BUS_Y}`,
  ...PR_LEAF_CENTERS.map((cx) => `M ${cx} ${SUB_BUS_Y} L ${cx} 310`),
];

export function OrganizationalDiagram() {
  const reduce = useReducedMotion();

  const linePropsFor = (i: number) => ({
    initial: reduce ? (false as const) : { pathLength: 0, opacity: 0 },
    whileInView: { pathLength: 1, opacity: 1 },
    transition: { duration: 0.65, ease: "easeInOut" as const, delay: reduce ? 0 : i * 0.04 },
    viewport: { once: true, margin: "-80px" },
  });

  const nodePropsFor = (delay: number) => ({
    initial: reduce ? (false as const) : { opacity: 0, y: 8 },
    whileInView: { opacity: 1, y: 0 },
    transition: { duration: 0.45, ease: "easeOut" as const, delay: reduce ? 0 : delay },
    viewport: { once: true, margin: "-80px" },
  });

  const sharedDefs = (
    <defs>
      <linearGradient id="org-leader-grad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="rgba(167, 139, 250, 0.22)" />
        <stop offset="100%" stopColor="rgba(122, 90, 230, 0.08)" />
      </linearGradient>
      <linearGradient id="org-primary-grad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="rgba(28, 18, 52, 0.92)" />
        <stop offset="100%" stopColor="rgba(10, 6, 22, 0.92)" />
      </linearGradient>
    </defs>
  );

  const ariaLabel =
    "DRACO organizational diagram. Captain and Co-Captain lead the team; Systems Engineers oversee the Launch Vehicle, Flight Performance, Recovery, Airbrakes, and Payload divisions; Safety operates independently; Treasurer oversees Business; Public Relations oversees Outreach and Social Media.";

  return (
    <>
      {/* Desktop — wide horizontal tree (lg+) */}
      <div className="-mx-5 hidden overflow-x-auto px-5 sm:mx-0 sm:px-0 lg:block">
        <svg
          viewBox={`0 0 ${VIEWBOX.w} ${VIEWBOX.h}`}
          preserveAspectRatio="xMidYMid meet"
          className="block h-auto w-full min-w-[920px]"
          role="img"
          aria-label={ariaLabel}
          xmlns="http://www.w3.org/2000/svg"
        >
          {sharedDefs}

          {/* Connectors */}
          <g stroke="rgba(167, 139, 250, 0.45)" strokeWidth={1} strokeLinecap="round" fill="none">
            {CONNECTORS.map((d, i) => (
              <motion.path key={`d-c-${i}`} d={d} {...linePropsFor(i)} />
            ))}
          </g>

          {/* Captain ⇄ Co-Captain coupling arrowheads */}
          <g fill="rgba(167, 139, 250, 0.85)">
            <motion.path d={`M ${CAPTAIN_RIGHT_X} ${COUPLING_Y} l 5 -3 l 0 6 z`} {...nodePropsFor(0.55)} />
            <motion.path d={`M ${COCAPTAIN_LEFT_X} ${COUPLING_Y} l -5 -3 l 0 6 z`} {...nodePropsFor(0.55)} />
          </g>

          {LEADERSHIP.map((n, i) => (
            <NodeRect key={n.id} node={n} kind="leader" {...nodePropsFor(0.25 + i * 0.06)} />
          ))}
          {PRIMARY.map((n, i) => (
            <NodeRect key={n.id} node={n} kind="primary" {...nodePropsFor(0.4 + i * 0.05)} />
          ))}
          {DIVISIONS.map((n, i) => (
            <NodeRect key={n.id} node={n} kind="leaf" {...nodePropsFor(0.65 + i * 0.04)} />
          ))}
        </svg>
      </div>

      {/* Mobile / tablet — vertical-tree (below lg). Renders statically (no
          framer-motion / whileInView) because iOS Safari's intersection
          observer can be unreliable for inline-SVG children inside a viewport
          trigger, which was leaving the whole tree stuck at the initial
          opacity:0 state on real phones. Static SVG guarantees it shows. */}
      <div className="mx-auto w-full max-w-[420px] lg:hidden">
        <svg
          viewBox={`0 0 ${MOBILE_VIEWBOX.w} ${MOBILE_VIEWBOX.h}`}
          preserveAspectRatio="xMidYMid meet"
          className="block h-auto w-full"
          role="img"
          aria-label={ariaLabel}
          xmlns="http://www.w3.org/2000/svg"
        >
          {sharedDefs}

          {/* Connectors */}
          <g stroke="rgba(167, 139, 250, 0.55)" strokeWidth={1} strokeLinecap="round" fill="none">
            {MOBILE_CONNECTORS.map((d, i) => (
              <path key={`m-c-${i}`} d={d} />
            ))}
          </g>

          {/* Captain ⇄ Co-Captain coupling arrowheads (mobile) */}
          <g fill="rgba(167, 139, 250, 0.85)">
            <path d={`M ${MOBILE_CAPTAIN_RIGHT_X} ${MOBILE_COUPLING_Y} l 5 -3 l 0 6 z`} />
            <path d={`M ${MOBILE_COCAPTAIN_LEFT_X} ${MOBILE_COUPLING_Y} l -5 -3 l 0 6 z`} />
          </g>

          {MOBILE_LEADERSHIP.map((n) => (
            <StaticNodeRect key={n.id} node={n} kind="leader" />
          ))}
          {MOBILE_PRIMARY.map((n) => (
            <StaticNodeRect key={n.id} node={n} kind="primary" />
          ))}
          {MOBILE_DIVISIONS.map((n) => (
            <StaticNodeRect key={n.id} node={n} kind="leaf" />
          ))}
        </svg>
      </div>
    </>
  );
}

// ── Internal: single node ───────────────────────────────────────────────────

type NodeKind = "leader" | "primary" | "leaf";

interface NodeRectProps {
  node: OrgNode;
  kind: NodeKind;
  initial: false | { opacity: number; y: number };
  whileInView: { opacity: number; y: number };
  transition: { duration: number; ease: "easeOut"; delay: number };
  viewport: { once: boolean; margin: string };
}

function NodeRect({ node, kind, ...motionProps }: NodeRectProps) {
  const { x, y, w, h, label } = node;
  const cx = x + w / 2;
  const cy = y + h / 2;

  const style = STYLE[kind];
  const lines = Array.isArray(label) ? label : [label];
  const lineH = style.lineH;
  const blockOffset = -((lines.length - 1) * lineH) / 2;

  return (
    <motion.g {...motionProps}>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={2}
        ry={2}
        fill={style.fill}
        stroke={style.stroke}
        strokeWidth={style.strokeWidth}
      />
      {/* Hairline brand stripe across the top of primary coordination nodes —
          gives the technical-diagram tag without a heavier border. */}
      {kind === "primary" && (
        <rect
          x={x + 1.2}
          y={y + 1.2}
          width={w - 2.4}
          height={1.6}
          fill="rgba(167, 139, 250, 0.75)"
        />
      )}
      <text
        x={cx}
        y={cy + (kind === "leader" ? 1 : 0)}
        textAnchor="middle"
        dominantBaseline="central"
        fill={style.textColor}
        fontSize={style.fontSize}
        fontFamily={style.fontFamily}
        fontWeight={style.fontWeight}
        letterSpacing={style.letterSpacing}
        style={kind === "leader" ? { textTransform: "uppercase" } : undefined}
      >
        {lines.map((line, j) => (
          <tspan key={line} x={cx} dy={j === 0 ? blockOffset : lineH}>
            {line}
          </tspan>
        ))}
      </text>
    </motion.g>
  );
}

/** Plain-SVG twin of NodeRect — no framer-motion. Used by the mobile diagram
 *  so the tree always renders even when the host browser's intersection
 *  observer doesn't kick whileInView for SVG children. */
function StaticNodeRect({ node, kind }: { node: OrgNode; kind: NodeKind }) {
  const { x, y, w, h, label } = node;
  const cx = x + w / 2;
  const cy = y + h / 2;

  const style = STYLE[kind];
  const lines = Array.isArray(label) ? label : [label];
  const lineH = style.lineH;
  const blockOffset = -((lines.length - 1) * lineH) / 2;
  // Per-kind visual baseline correction. Safari and a few other engines
  // place dominantBaseline="middle" slightly above the geometric box
  // center; primary nodes also have a brand stripe occupying ~2.8 of the
  // top edge that the text needs to clear. Tiny positive offsets give a
  // truly centered look on every browser.
  const textYOffset = kind === "leader" ? 2 : kind === "primary" ? 2 : 1;

  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={2}
        ry={2}
        fill={style.fill}
        stroke={style.stroke}
        strokeWidth={style.strokeWidth}
      />
      {kind === "primary" && (
        <rect x={x + 1.2} y={y + 1.2} width={w - 2.4} height={1.6} fill="rgba(167, 139, 250, 0.75)" />
      )}
      <text
        x={cx}
        y={cy + textYOffset}
        textAnchor="middle"
        dominantBaseline="middle"
        fill={style.textColor}
        fontSize={style.fontSize}
        fontFamily={style.fontFamily}
        fontWeight={style.fontWeight}
        letterSpacing={style.letterSpacing}
        style={kind === "leader" ? { textTransform: "uppercase" } : undefined}
      >
        {lines.map((line, j) => (
          <tspan key={line} x={cx} dy={j === 0 ? blockOffset : lineH}>
            {line}
          </tspan>
        ))}
      </text>
    </g>
  );
}

const STYLE: Record<
  NodeKind,
  {
    fill: string;
    stroke: string;
    strokeWidth: number;
    textColor: string;
    fontFamily: string;
    fontSize: number;
    fontWeight: number;
    letterSpacing: number;
    lineH: number;
  }
> = {
  leader: {
    fill: "url(#org-leader-grad)",
    stroke: "rgba(167, 139, 250, 0.6)",
    strokeWidth: 1.4,
    textColor: "rgba(255, 255, 255, 0.96)",
    fontFamily: "var(--font-display), ui-sans-serif, system-ui, sans-serif",
    fontSize: 16,
    fontWeight: 400,
    letterSpacing: 1.6,
    lineH: 0, // single line only
  },
  primary: {
    fill: "url(#org-primary-grad)",
    stroke: "rgba(255, 255, 255, 0.20)",
    strokeWidth: 1,
    textColor: "rgba(255, 255, 255, 0.94)",
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
    fontSize: 10.5,
    fontWeight: 500,
    letterSpacing: 1.2,
    lineH: 12,
  },
  leaf: {
    fill: "rgba(10, 6, 22, 0.62)",
    stroke: "rgba(255, 255, 255, 0.13)",
    strokeWidth: 0.9,
    textColor: "rgba(255, 255, 255, 0.86)",
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
    fontSize: 9.5,
    fontWeight: 500,
    letterSpacing: 0.9,
    lineH: 11,
  },
};
