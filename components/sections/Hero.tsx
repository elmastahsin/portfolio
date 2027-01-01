"use client";

import { Moon, Sun } from "lucide-react";
import ProjectShelf from "../ProjectShelf";
import { useProfile } from "../ProfileContext";
import { useLanguage } from "../LanguageContext";
import { useTheme } from "../ThemeContext";
import { translations } from "@/data/profile";
import { galleryProjects } from "@/lib/projects";

const pages = ["projects", "experience", "education", "about", "blog", "contact"] as const;

export default function Hero() {
  const { profile } = useProfile();
  const { language, toggleLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const tr = language === "tr";
  const labels = translations[language].nav;
  const links = [
    ["CV", profile.cvUrl],
    ["GitHub", profile.socials.github],
    ["LinkedIn", profile.socials.linkedin],
  ].filter((link): link is [string, string] => Boolean(link[1]));

  return (
    <>
      <header className="topbar">
        <nav aria-label={tr ? "Bölümler" : "Sections"}>
          {pages.map((page) => <a key={page} href={`#${page}`}>{labels[page]}</a>)}
        </nav>
        <div>
          <button type="button" onClick={toggleLanguage} lang={tr ? "en" : "tr"}>{tr ? "English" : "Türkçe"}</button>
          <button type="button" onClick={toggleTheme} aria-label={tr ? "Temayı değiştir" : "Toggle theme"}>
            {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
          </button>
        </div>
      </header>
      <section id="home" className="hero">
        <div className="intro">
          <h1>{tr ? `Merhaba, ben ${profile.name}.` : `Hi, I’m ${profile.name}.`}</h1>
          <p>
            {tr
              ? "Bilgisayar mühendisiyim. Yapay zekâ destekli ürünler ve macOS uygulamaları geliştiriyor, arkalarındaki sistemleri de kendim kuruyorum."
              : "I’m a computer engineer. I make AI-powered products and macOS apps, and build the systems behind them myself."}
          </p>
          <div className="links">
            {links.map(([label, url]) => (
              <a key={label} href={url} target="_blank" rel="noopener noreferrer">{label}</a>
            ))}
          </div>
        </div>
        <ProjectShelf tr={tr} projects={galleryProjects(profile.projects)} />
      </section>
    </>
  );
}
