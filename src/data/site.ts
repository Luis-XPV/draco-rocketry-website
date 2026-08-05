/**
 * Global site configuration.
 * Edit these values to update site-wide content (name, email, taglines, links).
 */
export const site = {
  name: "DRACO Rocketry Team",
  shortName: "DRACO",
  tagline: "Del Colegio Pa'l Mundo",
  university: "University of Puerto Rico at Mayagüez",
  email: "draco.uprm2023@outlook.com",
  description:
    "DRACO is Puerto Rico's high-power rocketry team, designing, manufacturing, testing, and launching real aerospace systems while developing the next generation of engineers.",
  // Logo used in navbar, footer, and as the temporary hero visual.
  logo: "/images/logo/draco-logo.jpeg",
  // Sponsorship proposal PDF (stored in /public/documents).
  sponsorshipProposal: "/documents/draco-sponsorship-proposal-2026-2027.pdf",
  // Recruitment form link (Google Form).
  recruitmentForm: "https://forms.gle/5fS4qN3WxZn4GAjMA",
  // Recruitment cycle. The Join Us page flips to its "closed" state on its own
  // once `deadline` passes — for the next cycle just update both fields.
  recruitment: {
    deadline: "2026-06-13T23:59:59-04:00",
    deadlineLabel: "June 13",
  },
} as const;

/** True while the current recruitment cycle is still accepting applications.
 *  Evaluated at build/render time — redeploying after the deadline closes it. */
export const isRecruitmentOpen = () =>
  Date.now() <= new Date(site.recruitment.deadline).getTime();

export const mailto = `mailto:${site.email}`;
