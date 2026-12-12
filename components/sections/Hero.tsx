"use client";

import React, { useEffect, useRef, useState } from "react";
import Button from "../ui/Button";
import Signature from "./Signature";
import ProfileRequest from "./ProfileRequest";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { useProfile } from "../ProfileContext";
import { useLanguage } from "../LanguageContext";
import { translations } from "@/data/profile";
import { scrollToSection } from "@/lib/scroll";
import { prefersReducedMotion } from "@/lib/spring";

export default function Hero() {
  const { profile } = useProfile();
  const { language } = useLanguage();
  const t = translations[language].buttons;
  const sectionRef = useRef<HTMLElement>(null);
  const [time, setTime] = useState<string | null>(null);

  // Set after mount so server and client HTML match; minute precision is enough.
  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat("tr-TR", { timeZone: "Europe/Istanbul", hour: "2-digit", minute: "2-digit" }).format(new Date());
    const tick = () => setTime(format());
    const first = setTimeout(tick, 0);
    const timer = setInterval(tick, 15_000);
    return () => {
      clearTimeout(first);
      clearInterval(timer);
    };
  }, []);

  const now = profile.experience[0];
  const tr = language === "tr";

  // The headline recedes as the next section slides over it. Progress is written
  // to a CSS variable once per frame; the transform itself is pure CSS.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const progress = Math.min(Math.max(window.scrollY / (section.offsetHeight * 0.7), 0), 1);
      section.style.setProperty("--hero-progress", progress.toFixed(3));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[76svh] md:min-h-[88svh] flex items-center justify-center px-6 pt-24 pb-8 md:pt-12 md:pb-0 overflow-hidden"
    >
      {/* Recede and fade-in live on separate elements: an animation's fill would
          otherwise pin the transform and freeze the scroll effect. */}
      <div className="hero-recede max-w-[1080px] w-full mx-auto text-left">
        <div className="animate-fade-in lg:grid lg:grid-cols-[minmax(0,1fr)_34%] lg:items-center lg:gap-12">
        <div>
        <p className="text-sm md:text-[17px] text-text-secondary mb-5 inline-flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-accent-primary" aria-hidden />
          {language === "tr" ? "Yeni fırsatlara açık" : "Open to new opportunities"}
        </p>

        <h1 className="font-display font-semibold text-text-primary text-[clamp(3rem,1.6rem+7vw,7.5rem)] leading-[1.02] tracking-[-0.035em]">
          {profile.name}
        </h1>

        <p className="mt-4 text-balance font-display italic text-text-secondary text-[clamp(1.375rem,1.1rem+1.4vw,2.125rem)] leading-tight tracking-[-0.02em]">
          {profile.title}
        </p>

        <p className="mt-6 max-w-2xl text-[17px] md:text-[19px] leading-relaxed text-text-secondary">
          {profile.tagline}
        </p>

        <div className="mt-8 md:mt-10 flex flex-wrap items-center justify-start gap-x-5 md:gap-x-8 gap-y-4">
          <Button size="lg" onClick={() => scrollToSection("projects")}>
            {language === "tr" ? "Projeleri gör" : "See projects"}
          </Button>
          {profile.cvUrl && (
            <a
              href={profile.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center text-[17px] text-accent-primary hover:underline"
            >
              {t.downloadCv}
              <ChevronRight size={18} className="press-motion group-hover:translate-x-0.5" />
            </a>
          )}
        </div>
        {(profile.socials.github || profile.socials.linkedin) && (
          <div className="mt-5 flex gap-6 text-sm text-text-secondary">
            {Object.entries({ GitHub: profile.socials.github, LinkedIn: profile.socials.linkedin }).map(([label, href]) =>
              href && (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-1 hover:text-accent-primary hover:underline underline-offset-4">
                  {label} <ArrowUpRight size={15} aria-hidden />
                </a>
              )
            )}
          </div>
        )}
        </div>

        <aside className="mt-2 lg:mt-0 font-mono text-xs leading-relaxed" aria-label={tr ? "Şu an" : "Now"}>
          <Signature tr={tr} />
          <div className="hidden lg:flex justify-between gap-3 border-t border-border-color py-4 text-text-secondary">
            <span>Ankara · <span className="tabular-nums">{time ?? "--:--"}</span></span>
            {now && <span>{tr ? "Şu an" : "Now"} @ {now.company}</span>}
          </div>
          <ProfileRequest tr={tr} />
        </aside>
        </div>
      </div>
    </section>
  );
}
