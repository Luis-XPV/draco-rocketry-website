"use client";

import { useEffect } from "react";
import { ScrollTrigger } from "@/lib/gsap";
import { HeroScene } from "./HeroScene";
import { CentralStage } from "./CentralStage";
import { FinalCTAScene } from "./FinalCTAScene";

/**
 * DRACO Home — a single continuous scroll-driven mission experience.
 *
 *   Scene 0  Hero (full-screen, video-ready)
 *   Scenes 1–6  CentralStage: Koeia stays vertical + centered while the
 *               surrounding content (about → metrics+rotation → rockets →
 *               division wireframe scan → sponsors → follow us) cross-fades.
 *   Scene 7  Final CTA (team photo)
 *
 * Reduced-motion users get clean static sections (see CentralStage fallback).
 */
export function HomeExperience() {
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    if (typeof document !== "undefined" && "fonts" in document) {
      document.fonts.ready.then(refresh).catch(() => {});
    }
    const t = window.setTimeout(refresh, 700);
    return () => {
      window.removeEventListener("load", refresh);
      window.clearTimeout(t);
    };
  }, []);

  return (
    <>
      <HeroScene />
      <CentralStage />
      <FinalCTAScene />
    </>
  );
}
