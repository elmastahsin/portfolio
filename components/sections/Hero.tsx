"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowDownRight, ArrowUpRight, MapPin } from "lucide-react";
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

  const [first, ...rest] = profile.name.trim().split(/\s+/);

  return (
    <section id="home" className="cover scroll-mt-16">
      <Image
        src="/fiber-loop.webp"
        alt=""
        fill
        sizes="100vw"
        fetchPriority="high"
        loading="eager"
        className="cover-image"
      />
      <div className="portfolio-width cover-body">
        <div className="cover-copy animate-fade-in">
          <p className="cover-status">
            <span aria-hidden="true" />
            {tr ? "Yeni fırsatlara açık" : "Open to new opportunities"}
          </p>
          <h1>
            {first}{" "}
            <span>{rest.join(" ")}<i aria-hidden="true">.</i></span>
          </h1>
          <p className="cover-role">{profile.title}</p>
          <div className="cover-links">
            {profile.projects.length > 0 && (
              <a href="#projects" className="cover-primary">
                {tr ? "Projeleri keşfet" : "Explore work"} <ArrowDownRight size={20} />
              </a>
            )}
            {profile.cvUrl && (
              <a href={profile.cvUrl} target="_blank" rel="noopener noreferrer">
                {t.downloadCv} <ArrowUpRight size={17} />
              </a>
            )}
          </div>
        </div>
        <div className="cover-foot">
          <span><MapPin size={15} /> {profile.location} {time && <time>{time} GMT+3</time>}</span>
          <div className="flex gap-5">
            {profile.socials.github && <a href={profile.socials.github}>GitHub <ArrowUpRight size={15} /></a>}
            {profile.socials.linkedin && <a href={profile.socials.linkedin}>LinkedIn <ArrowUpRight size={15} /></a>}
          </div>
        </div>
      </div>
    </section>
  );
}
