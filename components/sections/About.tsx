"use client";

import Section from "../ui/Section";
import { useProfile } from "../ProfileContext";
import { useLanguage } from "../LanguageContext";
import { translations } from "@/data/profile";

export default function About() {
  const { profile } = useProfile();
  const { language } = useLanguage();
  // Rows saved before skills became a list are objects; those have nothing to list here.
  const skills = Array.isArray(profile.skills) ? profile.skills : [];
  return (
    <Section id="about" title={translations[language].sections.aboutTitle}>
      <p className="statement">{profile.about.bio.trim()}</p>
      <dl id="skills" className="specs">
        {skills.map((group) => (
          <div key={group.title}>
            <dt>{group.title}</dt>
            <dd>{group.items.join(", ")}</dd>
          </div>
        ))}
        {profile.languages?.length > 0 && (
          <div>
            <dt>{language === "tr" ? "Diller" : "Languages"}</dt>
            <dd>{profile.languages.join(", ")}</dd>
          </div>
        )}
      </dl>
    </Section>
  );
}
