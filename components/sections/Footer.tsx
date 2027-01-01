"use client";

import React from "react";
import { useProfile } from "../ProfileContext";
import { useLanguage } from "../LanguageContext";

export default function Footer() {
  const { profile } = useProfile();
  const { socials } = profile;
  const { language } = useLanguage();
  const currentYear = new Date().getFullYear();

  const links = [
    { label: "GitHub", href: socials.github },
    { label: "LinkedIn", href: socials.linkedin },
    { label: "Medium", href: socials.medium },
    { label: "X", href: socials.twitter },
    { label: "Google Scholar", href: socials.scholar },
    { label: language === "tr" ? "E-posta" : "Email", href: socials.email },
  ].filter((link): link is { label: string; href: string } => Boolean(link.href));

  return (
    <footer>
      <nav className="links" aria-label={language === "tr" ? "Sosyal bağlantılar" : "Social links"}>
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            {...(link.href.startsWith("mailto:") ? {} : { target: "_blank", rel: "noopener noreferrer" })}
          >
            {link.label}
          </a>
        ))}
      </nav>
      <p className="quiet">&copy; {currentYear} {profile.name}</p>
    </footer>
  );
}
