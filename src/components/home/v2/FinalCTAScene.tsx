"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { useScene } from "../useScene";
import { Button } from "@/components/ui/Button";
import { homeV2Assets, homeV2Copy } from "@/data/home";

/**
 * Scene 7 — Final CTA. Team launch-day photo with a TOP fade from black (so
 * Scene 6 dissolves in with no hard line) plus a left-side scrim for the copy.
 */
export function FinalCTAScene() {
  const ref = useScene(({ root, c, q }) => {
    const media = root.querySelector(".cta-media");
    const items = q("[data-reveal]");
    if (c.reduce) return;

    gsap.set(items, { autoAlpha: 0, y: 22 });
    gsap.to(items, {
      autoAlpha: 1,
      y: 0,
      stagger: 0.15,
      duration: 1.1,
      ease: "power2.out",
      scrollTrigger: { trigger: root, start: "top 70%" },
    });
    if (media) {
      gsap.fromTo(
        media,
        { scale: 1.14, yPercent: -3 },
        { scale: 1, yPercent: 0, ease: "none", scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: true } },
      );
    }
  });

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      className="relative flex min-h-[100svh] items-end overflow-hidden bg-black"
      aria-label="Help power the next mission"
    >
      <div className="cta-media absolute inset-0">
        <Image
          src={homeV2Assets.teamPhoto}
          alt="The DRACO Rocketry team with Koeia on launch day at NASA Student Launch"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>
      {/* Top fade from black (smooth entry from Scene 6) + left scrim for copy. */}
      <div aria-hidden className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-black to-transparent" />
      <div aria-hidden className="absolute inset-0 scrim-l" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

      <div className="container-page relative z-10 w-full pb-24 pt-40">
        <div className="max-w-2xl">
          <p data-reveal className="label-violet">{homeV2Copy.finalCta.eyebrow}</p>
          <h2 data-reveal className="mt-6 display-hero text-[2rem] leading-[1.05] text-white sm:text-5xl lg:text-[3.5rem]">
            {homeV2Copy.finalCta.title}
          </h2>
          <p data-reveal className="mt-6 max-w-xl text-base leading-relaxed text-platinum/85 sm:text-lg">
            {homeV2Copy.finalCta.body}
          </p>
          <div data-reveal className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href="/sponsors" variant="primary" size="lg">
              Sponsor Us
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href="/join-us" variant="secondary" size="lg">
              Join the Team
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
