"use client";

import { useCallback, useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "./ThemeContext";
import { useProfile } from "./ProfileContext";
import { useLanguage } from "./LanguageContext";
import { translations } from "@/data/profile";
import Sheet from "./ui/Sheet";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { profile } = useProfile();
  const { language, toggleLanguage } = useLanguage();
  const t = translations[language].nav;
  const tr = language === "tr";
  const [hasBlogs, setHasBlogs] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    fetch("/api/blogs")
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => setHasBlogs(Array.isArray(data) && data.length > 0))
      .catch(() => {});
  }, []);

  const navItems = [
    ...(profile.projects.length > 0 ? [{ label: t.projects, id: "projects" }] : []),
    { label: t.experience, id: "experience" },
    { label: t.about, id: "about" },
    { label: t.skills, id: "skills" },
    { label: t.education, id: "education" },
    ...(hasBlogs ? [{ label: t.blog, id: "blog" }] : []),
    { label: t.contact, id: "contact" },
  ];
  const sectionIds = ["home", ...navItems.map((item) => item.id)].join(",");

  useEffect(() => {
    const sections = sectionIds.split(",")
      .map((id) => document.getElementById(id))
      .filter((section) => section !== null);
    let observer: IntersectionObserver | undefined;

    const observeSections = () => {
      observer?.disconnect();
      const height = document.documentElement.clientHeight;
      const readingLine = Math.floor(height * 0.4);
      observer = new IntersectionObserver((entries) => {
        const entered = entries.find((entry) => entry.isIntersecting);
        if (entered) setActiveSection(entered.target.id);
      }, { rootMargin: `-${readingLine}px 0px -${height - readingLine - 1}px 0px` });
      sections.forEach((section) => observer?.observe(section));
    };

    observeSections();
    window.addEventListener("resize", observeSections);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", observeSections);
    };
  }, [sectionIds]);

  const closeMenu = useCallback(() => setIsMobileMenuOpen(false), []);
  const navLabel = tr ? "Ana gezinme" : "Main navigation";

  return (
    <>
      <header className="portfolio-header sticky top-0 z-40">
        <div className="portfolio-width flex min-h-16 items-center justify-between gap-3">
          <a href="#home" className="wordmark">
            <span aria-hidden="true">{profile.name.split(/\s+/).map((part) => part[0]).join("")}<b>.</b></span>
            <span className="sr-only">{profile.name}</span>
          </a>

          <nav className="ml-auto hidden shrink-0 items-center gap-0.5 lg:flex" aria-label={navLabel}>
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={activeSection === item.id ? "location" : undefined}
                className="press-motion rounded-md px-2.5 py-2 text-[13px] font-medium text-text-secondary hover:bg-bg-tertiary hover:text-text-primary aria-[current=location]:bg-bg-tertiary aria-[current=location]:text-text-primary"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-1 lg:border-l lg:border-border-color lg:pl-3">
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label={tr ? "Switch to English" : "Türkçeye geç"}
              className="press-motion grid size-10 cursor-pointer place-items-center rounded-md text-xs font-semibold text-text-secondary hover:bg-bg-tertiary hover:text-text-primary"
            >
              {tr ? "EN" : "TR"}
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "light"
                ? (tr ? "Koyu temaya geç" : "Use dark appearance")
                : (tr ? "Açık temaya geç" : "Use light appearance")}
              className="press-motion grid size-10 cursor-pointer place-items-center rounded-md text-text-secondary hover:bg-bg-tertiary hover:text-text-primary"
            >
              {theme === "light" ? <Moon size={17} /> : <Sun size={17} />}
            </button>
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label={tr ? "Menüyü aç" : "Open menu"}
              aria-haspopup="dialog"
              aria-expanded={isMobileMenuOpen}
              className="press-motion grid size-10 cursor-pointer place-items-center rounded-md text-text-primary hover:bg-bg-tertiary lg:hidden"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      <Sheet
        open={isMobileMenuOpen}
        onClose={closeMenu}
        label={navLabel}
      >
        <div className="flex justify-end px-5">
          <button
            type="button"
            onClick={closeMenu}
            aria-label={tr ? "Menüyü kapat" : "Close menu"}
            className="grid size-10 place-items-center rounded-md text-text-primary hover:bg-bg-tertiary"
          >
            <X size={19} />
          </button>
        </div>
        <nav className="flex flex-col px-6 pb-6" aria-label={navLabel}>
          {[{ id: "home", label: tr ? "Ana Sayfa" : "Home" }, ...navItems].map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={closeMenu}
              aria-current={activeSection === item.id ? "location" : undefined}
              className="press-motion border-b border-border-color/60 py-3 text-left text-2xl font-semibold tracking-tight text-text-secondary last:border-0 aria-[current=location]:text-text-primary"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </Sheet>
    </>
  );
}
