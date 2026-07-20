import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/data/site";
import { navLinks, navCtas } from "@/data/navigation";
import { SocialLinks } from "@/components/SocialLinks";
import { Button } from "@/components/ui/Button";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-ink-950">
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-brand-500/40 to-transparent" />
      <div aria-hidden className="absolute bottom-[-30%] left-1/2 -z-10 h-72 w-[700px] -translate-x-1/2 rounded-full bg-brand-800/15 blur-[130px]" />

      <div className="container-page py-16">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr_1fr]">
          {/* Brand */}
          <div className="max-w-sm">
            <Link href="/" className="flex items-center gap-3" aria-label={`${site.name} home`}>
              <span className="relative h-11 w-11 overflow-hidden rounded-full ring-1 ring-white/15">
                <Image src={site.logo} alt="" fill sizes="44px" className="object-cover" />
              </span>
              <span className="flex flex-col leading-none">
                <span className="display-xl text-xl font-normal tracking-[0.16em] text-white">DRACO</span>
                <span className="font-mono text-[9px] font-medium uppercase tracking-[0.3em] text-steel">
                  Rocketry Team
                </span>
              </span>
            </Link>
            <p className="mt-5 text-sm leading-relaxed text-steel">
              Puerto Rico&apos;s high-power rocketry team — designing, building, testing,
              and launching real aerospace systems while developing the next
              generation of engineers.
            </p>
            <SocialLinks className="mt-6" />
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-mono text-[10px] font-medium uppercase tracking-[0.24em] text-steel">
              Explore
            </h3>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-platinum/80 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Get involved */}
          <div>
            <h3 className="font-mono text-[10px] font-medium uppercase tracking-[0.24em] text-steel">
              Get Involved
            </h3>
            <div className="mt-5 flex flex-col gap-3">
              <Button href={navCtas.sponsor.href} variant="outline" size="sm" className="justify-between">
                {navCtas.sponsor.label}
                <ArrowUpRight className="h-4 w-4" />
              </Button>
              <Button href={navCtas.join.href} variant="primary" size="sm" className="justify-between">
                {navCtas.join.label}
                <ArrowUpRight className="h-4 w-4" />
              </Button>
              <a
                href={`mailto:${site.email}`}
                className="mt-1 text-sm text-platinum/80 transition-colors hover:text-white"
              >
                {site.email}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-7 text-xs text-steel sm:flex-row sm:items-center">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p className="font-mono tracking-[0.24em] text-brand-300/80">
            {site.tagline.toUpperCase()}
          </p>
        </div>
      </div>
    </footer>
  );
}
