"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";
import { GridOverlay } from "../site/GridOverlay";
import { LocaleProvider } from "../site/LocaleProvider";
import { SiteChrome } from "../site/SiteChrome";
import { useHomeIntroAnimation } from "./animation/useHomeIntroAnimation";
import { LoadingScreen } from "./chrome/LoadingScreen";
import { ScrollRail } from "./chrome/ScrollRail";
import { AboutSection } from "./sections/AboutSection/AboutSection";
import { ContactSection } from "./sections/ContactSection/ContactSection";
import { HeroSection } from "./sections/HeroSection/HeroSection";
import { PurposeSection } from "./sections/PurposeSection/PurposeSection";
import { WorkSection } from "./sections/WorkSection/WorkSection";
import { useHomeLoadingSequence } from "./useHomeLoadingSequence";

const HomeVisualCanvas = dynamic(() => import("./visuals/HomeVisualCanvas"), { ssr: false });

export function HomeExperience() {
  const root = useRef<HTMLDivElement>(null);
  const loading = useHomeLoadingSequence();
  useHomeIntroAnimation(root, loading.introReady);
  const veil = useRef<HTMLDivElement>(null);

  // As the hero scrolls away its canvas washes into the page through a halftone
  // of growing paper dots, and washes back in as the contact section arrives.
  useEffect(() => {
    const scroller = document.getElementById("home-scroll");
    const hero = document.getElementById("top");
    if (!scroller || !hero || !veil.current) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const height = Math.max(1, scroller.clientHeight);
      const out = Math.min(1, Math.max(0, scroller.scrollTop / (hero.offsetHeight * 0.85)));
      const contactTop = document.getElementById("contact")?.getBoundingClientRect().top ?? height;
      const back = Math.min(1, Math.max(0, 1 - contactTop / height));
      const wash = (out * (1 - back)).toFixed(3);
      if (!veil.current) return;
      // Keep the paper layer off the canvas when its mask has zero-radius dots.
      veil.current.style.visibility = wash === "0.000" ? "hidden" : "visible";
      veil.current.style.setProperty("--wash", wash);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    scroller.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      scroller.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <LocaleProvider>
    <div ref={root} className={`home-root${loading.introReady ? " intro-ready" : ""}`}>
      <HomeVisualCanvas
        onProgress={loading.handleSceneProgress}
        onReady={loading.handleSceneReady}
      />
      <div ref={veil} className="hero-dissolve" aria-hidden="true" />
      <GridOverlay />
      <SiteChrome scramble />
      {!loading.introReady && (
        <LoadingScreen progress={loading.sceneProgress} leaving={loading.loaderLeaving} />
      )}
      <ScrollRail enabled={loading.introReady} />

      <main id="home-scroll" className="home-scroll no-scrollbar">
        <HeroSection />
        <AboutSection />
        <WorkSection />
        <PurposeSection />
        <ContactSection />
      </main>
    </div>
    </LocaleProvider>
  );
}
