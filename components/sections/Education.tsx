"use client";

import Section from "../ui/Section";
import { useProfile } from "../ProfileContext";
import { useLanguage } from "../LanguageContext";
import { translations } from "@/data/profile";

export default function Education() {
  const { profile } = useProfile();
  const { language } = useLanguage();
  const tr = language === "tr";
  const sections = translations[language].sections;
  return (
    <Section id="education" title={sections.educationTitle}>
      <ol className="entries">
        {profile.education.map((item) => (
          <li key={item.university + item.department}>
            <div>
              <h3>{item.department}</h3>
              <p className="quiet">{item.dateRange}</p>
            </div>
            <div>
              <p className="lead">{item.university}</p>
              <p>{item.degree}</p>
              {item.focus && <p>{item.focus}</p>}
              {!!item.coursework?.length && (
                <p className="quiet">{tr ? "Dersler: " : "Coursework: "}{item.coursework.join(", ")}</p>
              )}
            </div>
          </li>
        ))}
      </ol>
      {!!profile.certifications?.length && (
        <div id="certifications">
          <h2 className="minor">{sections.certificationsTitle}</h2>
          <ol className="entries">
            {profile.certifications.map((item) => (
              <li key={item.title}>
                <div>
                  <h3>{item.date}</h3>
                </div>
                <div>
                  <p className="lead">{item.title}</p>
                  <p>{item.issuer}</p>
                  {item.description && <p>{item.description}</p>}
                  {item.url && (
                    <div className="links">
                      <a href={item.url} target="_blank" rel="noopener noreferrer">{tr ? "Doğrula" : "Verify"}</a>
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      )}
    </Section>
  );
}
