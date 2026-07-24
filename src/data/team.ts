/**
 * TEAM ROSTER — 2025–2026 Leadership
 * ───────────────────────────────────────────────────────────────────────────
 * This list holds the current leadership roster. Photos, LinkedIn, and email
 * are intentionally omitted until provided — cards fall back to a polished
 * initials avatar and mute/hide the missing icons automatically.
 *
 * To add a member: copy an entry, set `division` to a division slug (or
 * "leadership" / "business"), set `role`, and set `leadershipCategory`.
 *
 * Field guide:
 *  - name, position, division, major
 *  - image / linkedin / email   (optional — LinkedIn icon greys out when
 *    absent; email icon falls back to the general DRACO inbox when absent)
 *  - resume                      (optional, currently unused — the Resume
 *    button was removed from cards; kept in case it returns later)
 *  - role                         "lead" | "co-lead" | "member"
 *  - leadershipCategory           "executive" | "systems" | "division" | "business"
 */

import { divisions } from "./divisions";

export type MemberRole = "lead" | "co-lead" | "member";
export type LeadershipCategory = "executive" | "systems" | "division" | "business";

export interface Member {
  name: string;
  position: string;
  division: string;
  major?: string;
  image?: string;
  linkedin?: string;
  email?: string;
  resume?: string;
  role: MemberRole;
  leadershipCategory?: LeadershipCategory;
}

export const team: Member[] = [
  // ── Executive Leadership ──────────────────────────────────────────────
  { name: "Fernando Gierbolini", position: "Captain", division: "leadership", major: "Mechanical Engineering", image: "/images/team/fernando-gierbolini.jpg", email: "fernando.gierbolini@upr.edu", role: "lead", leadershipCategory: "executive" },
  { name: "Alexandra Rivera", position: "Co-Captain", division: "leadership", major: "Mechanical Engineering", image: "/images/team/alexandra-rivera.jpg", email: "alexandra.rivera58@upr.edu", role: "co-lead", leadershipCategory: "executive" },

  // ── Systems Integration ───────────────────────────────────────────────
  { name: "Athenas Berrios", position: "Systems Engineer", division: "leadership", major: "Mechanical Engineering", image: "/images/team/athenas-berrios.jpg", email: "athenas.berrios@upr.edu", role: "lead", leadershipCategory: "systems" },
  { name: "Steven Lopez", position: "Systems Engineer", division: "leadership", major: "Industrial Engineering", image: "/images/team/steven-lopez.jpg", email: "steven.lopez12@upr.edu", role: "lead", leadershipCategory: "systems" },

  // ── Launch Vehicle ────────────────────────────────────────────────────
  { name: "Isaly Rodriguez", position: "Launch Vehicle Lead", division: "launch-vehicle", major: "Mechanical Engineering", image: "/images/team/isaly-rodriguez.jpg", email: "isaly.rodriguez@upr.edu", role: "lead", leadershipCategory: "division" },
  { name: "Elian Cruz", position: "Launch Vehicle Co-Lead", division: "launch-vehicle", major: "Mechanical Engineering", image: "/images/team/elian-cruz.jpg", email: "elian.cruz@upr.edu", role: "co-lead", leadershipCategory: "division" },

  // ── Flight Performance ────────────────────────────────────────────────
  { name: "Raul Crespo", position: "Flight Performance Lead", division: "flight-performance", major: "Mechanical Engineering", image: "/images/team/raul-crespo.jpg", email: "raul.crespo4@upr.edu", role: "lead", leadershipCategory: "division" },
  { name: "Victoria Martinez", position: "Flight Performance Co-Lead", division: "flight-performance", major: "Mechanical Engineering", image: "/images/team/victoria-martinez.jpg", email: "victoria.martinez7@upr.edu", role: "co-lead", leadershipCategory: "division" },

  // ── Recovery ──────────────────────────────────────────────────────────
  { name: "Adriana Pratts", position: "Recovery Lead", division: "recovery", major: "Mechanical Engineering", image: "/images/team/adriana-pratts.jpg", email: "adriana.pratts@upr.edu", role: "lead", leadershipCategory: "division" },
  { name: "Diego Reveron", position: "Recovery Co-Lead", division: "recovery", major: "Mechanical Engineering", image: "/images/team/diego-reveron.jpg", email: "diego.reveron@upr.edu", role: "co-lead", leadershipCategory: "division" },

  // ── Airbrakes & Apogee Control ────────────────────────────────────────
  { name: "Luis Perez", position: "Airbrakes Lead", division: "airbrakes-apogee-control", major: "Mechanical Engineering", image: "/images/team/luis-perez.jpg", email: "luis.perez229@upr.edu", role: "lead", leadershipCategory: "division" },
  { name: "Anthony Garcia", position: "Airbrakes Co-Lead", division: "airbrakes-apogee-control", major: "Software Engineering", image: "/images/team/anthony-garcia.jpg", email: "anthony.garcia3@upr.edu", role: "co-lead", leadershipCategory: "division" },

  // ── Payload ───────────────────────────────────────────────────────────
  { name: "Daniel Marcano", position: "Payload Lead", division: "payload", major: "Mechanical Engineering", image: "/images/team/daniel-marcano.jpg", email: "daniel.marcano@upr.edu", role: "lead", leadershipCategory: "division" },
  { name: "Juan Gomez", position: "Payload Mechanical Lead", division: "payload", major: "Mechanical Engineering", image: "/images/team/juan-gomez.jpg", email: "juan.gomez16@upr.edu", role: "co-lead", leadershipCategory: "division" },
  { name: "Juan Cabrera", position: "Payload Electronics Lead", division: "payload", major: "Electrical Engineering", image: "/images/team/juan-cabrera.jpg", email: "juan.cabrera11@upr.edu", role: "co-lead", leadershipCategory: "division" },

  // ── Safety ────────────────────────────────────────────────────────────
  { name: "Ariana Negron", position: "Safety Lead", division: "safety", major: "Geology", image: "/images/team/ariana-negron.jpg", email: "ariana.negron2@upr.edu", role: "lead", leadershipCategory: "division" },
  { name: "Beatriz Suleiman", position: "Safety Co-Lead", division: "safety", major: "Mechanical Engineering", image: "/images/team/beatriz-suleiman.jpg", email: "beatriz.suleiman@upr.edu", role: "co-lead", leadershipCategory: "division" },

  // ── Business & Public Relations ───────────────────────────────────────
  { name: "Milena Medina", position: "Business Lead", division: "business", major: "Mechanical Engineering", image: "/images/team/milena-medina.jpg", email: "milena.medina1@upr.edu", role: "lead", leadershipCategory: "business" },
  { name: "Joel Pagan", position: "Business Co-Lead", division: "business", major: "Mechanical Engineering", image: "/images/team/joel-pagan.jpg", email: "joel.pagan1@upr.edu", role: "co-lead", leadershipCategory: "business" },
  { name: "Zolimar Dros", position: "Treasurer", division: "business", major: "Mechanical Engineering", image: "/images/team/zolimar-dros.jpg", email: "zolimar.dros@gmail.com", role: "co-lead", leadershipCategory: "business" },
  { name: "Gustavo Sierra", position: "Public Relations Lead", division: "business", major: "Mechanical Engineering", image: "/images/team/gustavo-sierra.jpg", email: "gustavo.sierra@upr.edu", role: "lead", leadershipCategory: "business" },

  // ── Division Members ──────────────────────────────────────────────────
  // Roster members (non-leadership). Major intentionally omitted where not
  // yet provided — the card hides it gracefully.
  // Launch Vehicle
  { name: "Dianaliz Soto", position: "Member", division: "launch-vehicle", image: "/images/team/dianaliz-soto.jpg", email: "dianaliz.soto@upr.edu", role: "member" },
  { name: "Jaycob Crespo", position: "Member", division: "launch-vehicle", image: "/images/team/jaycob-crespo.jpg", email: "jaycob.crespo@upr.edu", role: "member" },
  { name: "Xavier Torres", position: "Member", division: "launch-vehicle", image: "/images/team/xavier-torres.jpg", email: "xavier.torres10@upr.edu", role: "member" },
  // Flight Performance
  { name: "Adrian Reyes", position: "Member", division: "flight-performance", image: "/images/team/adrian-reyes.jpg", email: "adrian.reyes10@upr.edu", role: "member" },
  { name: "Dariem Feliciano", position: "Member", division: "flight-performance", image: "/images/team/dariem-feliciano.jpg", email: "dariem.feliciano@upr.edu", role: "member" },
  // Recovery
  { name: "Karelise Lopez", position: "Member", division: "recovery", image: "/images/team/karelise-lopez.jpg", email: "karelise.lopez@upr.edu", role: "member" },
  // Payload
  { name: "Daniel Valentin", position: "Member", division: "payload", image: "/images/team/daniel-valentin.jpg", email: "daniel.valentin5@upr.edu", role: "member" },
  { name: "Jared Portalatin", position: "Member", division: "payload", image: "/images/team/jared-portalatin.jpg", email: "jared.portalatin@upr.edu", role: "member" },
  { name: "Jonathan Velez", position: "Member", division: "payload", image: "/images/team/jonathan-velez.jpg", email: "jonathan.velez19@upr.edu", role: "member" },
  { name: "Juan Gonzalez", position: "Member", division: "payload", image: "/images/team/juan-gonzalez.jpg", email: "juan.gonzalez72@upr.edu", role: "member" },
  { name: "Yarimar Viera", position: "Member", division: "payload", image: "/images/team/yarimar-viera.jpg", email: "yarimar.viera@upr.edu", role: "member" },
  // Airbrakes & Apogee Control
  { name: "Kevin Gonzalez", position: "Member", division: "airbrakes-apogee-control", image: "/images/team/kevin-gonzalez.jpg", email: "kevin.gonzalez57@upr.edu", role: "member" },
  { name: "Luis Duran", position: "Member", division: "airbrakes-apogee-control", image: "/images/team/luis-duran.jpg", email: "luis.duran5@upr.edu", role: "member" },
  { name: "Yosef Santiago", position: "Member", division: "airbrakes-apogee-control", image: "/images/team/yosef-santiago.jpg", email: "yosef.santiago@upr.edu", role: "member" },
  // Business
  { name: "Jose Rios", position: "Member", division: "business", image: "/images/team/jose-rios.jpg", email: "jose.rios60@upr.edu", role: "member" },
];

// ── Selectors ───────────────────────────────────────────────────────────

export const executiveLeadership = team.filter(
  (m) => m.leadershipCategory === "executive",
);

export const systemsEngineers = team.filter(
  (m) => m.leadershipCategory === "systems",
);

/** Technical division leads only (used for Home leadership preview). */
export const divisionLeads = team.filter(
  (m) => m.leadershipCategory === "division" && m.role === "lead",
);

/** Leads + co-leads across all technical divisions (Team page leadership tab). */
export const divisionLeadership = team.filter(
  (m) => m.leadershipCategory === "division",
);

/** Business & Public Relations leadership (Team page leadership tab). */
export const businessLeadership = team.filter(
  (m) => m.leadershipCategory === "business",
);

// Slugs of technical divisions, derived from the divisions data so leadership
// grouping stays in sync with the division categories (Safety, Business, etc.).
const technicalDivisionSlugs = new Set(
  divisions.filter((d) => d.category === "technical").map((d) => d.slug),
);

const isLead = (m: Member) => m.role === "lead" || m.role === "co-lead";

/** Leads/co-leads of the technical divisions (Team page leadership tab). */
export const technicalDivisionLeadership = team.filter(
  (m) => isLead(m) && technicalDivisionSlugs.has(m.division),
);

/**
 * Leads/co-leads of the operations, outreach & support divisions
 * (Business, Outreach, Safety, Social Media) — Team page leadership tab.
 */
export const operationsLeadership = team.filter(
  (m) =>
    isLead(m) &&
    m.division !== "leadership" &&
    !technicalDivisionSlugs.has(m.division),
);

/** Home page preview: Captain, Co-Captain, Systems Engineers, Division Leads. */
export const leadershipPreview = [
  ...executiveLeadership,
  ...systemsEngineers,
  ...divisionLeads,
];

export function getDivisionMembers(slug: string) {
  const members = team.filter((m) => m.division === slug);
  return {
    leads: members.filter((m) => m.role === "lead" || m.role === "co-lead"),
    members: members.filter((m) => m.role === "member"),
  };
}
