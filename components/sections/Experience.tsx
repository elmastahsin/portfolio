"use client";

import Section from "../ui/Section";
import { useProfile } from "../ProfileContext";
import { useLanguage } from "../LanguageContext";
import { translations } from "@/data/profile";

export default function Experience() {
  const { profile } = useProfile();
  const { language } = useLanguage();
  return (
    <Section id="experience" title={translations[language].sections.experienceTitle}>
      <ol className="entries">
        {profile.experience.map((item) => (
          <li key={item.company + item.dateRange}>
            <div>
              <h3>{item.company}</h3>
              <p className="quiet">{item.dateRange}</p>
            </div>
            <div>
              <p className="lead">{item.role}</p>
              {[...item.responsibilities, ...(item.keyAchievements ?? [])].map((text) => <p key={text}>{text}</p>)}
              <p className="quiet">{item.location.replace(" · ", ", ")}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
