import { sponsors } from "@/data/sponsors";
import { SponsorLogoCard } from "@/components/cards/SponsorLogoCard";

/**
 * Sponsor logo wall — logos float directly on the page (no cards, no plates,
 * no borders). Two rows on tablet/desktop (3 columns × 2 rows), and a clean
 * 2-column stack on mobile. Every logo sits in an identical bounding box so
 * the six read at a consistent size with even spacing on all sides.
 */
export function SponsorWall() {
  return (
    <div className="grid grid-cols-2 items-center gap-x-10 gap-y-12 sm:grid-cols-3 sm:gap-x-14 sm:gap-y-16">
      {sponsors.map((s) => (
        <SponsorLogoCard key={s.name} sponsor={s} />
      ))}
    </div>
  );
}
