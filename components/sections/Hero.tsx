"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { useProfile } from "../ProfileContext";
import { useLanguage } from "../LanguageContext";
import { translations } from "@/data/profile";

export default function Hero() {
  const { profile } = useProfile();
  const { language } = useLanguage();
  const t = translations[language].buttons;
  const tr = language === "tr";
  const [time, setTime] = useState<string>();

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("tr-TR", {
      timeZone: "Europe/Istanbul",
      hour: "2-digit",
      minute: "2-digit",
    });
    const tick = () => setTime(formatter.format(new Date()));
    const first = setTimeout(tick, 0);
    const timer = setInterval(tick, 15_000);
    return () => {
      clearTimeout(first);
      clearInterval(timer);
    };
  }, []);

  return (
    <section id="home" className="portfolio-hero scroll-mt-16 px-6">
      <div className="portfolio-width portfolio-hero-grid animate-fade-in">
        <div className="min-w-0">
          <p className="mb-6 inline-flex items-center gap-2.5 text-sm font-medium text-text-secondary">
            <span className="portfolio-status-dot" aria-hidden="true" />
            {tr ? "Yeni fırsatlara açık" : "Open to new opportunities"}
          </p>
          <h1 className="portfolio-hero-name">{profile.name}</h1>
          <p className="portfolio-hero-role">{profile.title}</p>
          <p className="mt-5 max-w-[44ch] text-base leading-relaxed text-text-secondary sm:text-lg">
            {profile.tagline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {profile.projects.length > 0 && (
              <a className="portfolio-action portfolio-action-primary press-motion" href="#projects">
                {tr ? "Projeleri gör" : "Explore projects"}
                <ArrowDown size={17} aria-hidden="true" />
              </a>
            )}
            {profile.cvUrl && (
              <a
                href={profile.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="portfolio-action press-motion"
              >
                {t.downloadCv}
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        <div className="portfolio-hero-card">
          <div className="portfolio-hero-art">
            <Image
              src="/backend-sculpture.webp"
              alt=""
              fill
              sizes="(min-width: 1200px) 460px, (min-width: 900px) 40vw, calc(100vw - 48px)"
              loading="eager"
              fetchPriority="high"
            />
          </div>
          {profile.location && (
            <div className="portfolio-hero-caption">
              <span className="inline-flex min-w-0 items-center gap-2">
                <MapPin size={16} className="shrink-0 text-accent-primary" aria-hidden="true" />
                {profile.location}
              </span>
              {time && (
                <time dateTime={`${time}+03:00`} className="whitespace-nowrap font-mono text-xs tabular-nums">
                  {time} GMT+3
                </time>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
