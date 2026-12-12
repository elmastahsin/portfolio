"use client";

import React from "react";
import { ProjectIcon, ProjectPreview } from "./ProjectVisual";
import Section from "../ui/Section";
import { RestaurantDemo, ReminderDemo } from "./ProjectDemo";
import { useProfile } from "../ProfileContext";
import { useLanguage } from "../LanguageContext";
import { profileDataEn, translations, type Project } from "@/data/profile";
import { ArrowUpRight, Lock, MousePointerClick, Plus } from "lucide-react";

const demos = new Map([
  ["Gurme", RestaurantDemo],
  ["Todo Pay", ReminderDemo],
]);

function RowLink({ href, external = true, children }: { href: string; external?: boolean; children: React.ReactNode }) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group/link inline-flex items-center gap-0.5 text-[15px] text-accent-primary hover:underline underline-offset-4"
    >
      {children}
      <ArrowUpRight size={15} className="press-motion group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
    </a>
  );
}

function galleryProjects(projects: Project[]) {
  // The original SQLite seed predates the gallery and uses different project titles.
  const legacyTitles = [
    "Gurme Restaurant Recommendation App",
    "Varlık (Wealth & Asset Tracking Platform)",
    "Todo Pay – Credit Card Statement Processing & Payment Reminder App",
  ];
  if (legacyTitles.every(title => projects.some(p => p.title === title))) {
    const others = projects.filter(p => !legacyTitles.includes(p.title));
    const missing = profileDataEn.projects.filter(entry => {
      const name = entry.title.split(" – ")[0];
      return !others.some(p => p.title.split(" – ")[0] === name);
    });
    projects = [...missing, ...others];
  }
  const office = projects.find(p => p.title.startsWith("The Office – "));
  return office ? [office, ...projects.filter(p => p !== office)] : projects;
}

export default function Projects() {
  const { profile } = useProfile();
  const { projects } = profile;
  const { language } = useLanguage();
  const tSections = translations[language].sections;
  const tr = language === "tr";

  return (
    <Section id="projects" title={tSections.projectsTitle} subtitle={tSections.projectsSubtitle}>
      <ol className="border-b border-border-color">
        {galleryProjects(projects).map((project, idx) => {
          const isPrivate = project.visibility === "private";
          const [name, ...rest] = project.title.split(" – ");
          const Demo = demos.get(name.trim());
          const compact = ["DisplayDeck", "Spine", "FocusBlocker"].includes(name);
          const columns = compact ? "lg:grid-cols-[25rem_1fr]" : name === "The Office"
            ? "lg:grid-cols-[minmax(0,1fr)_18rem]"
            : "lg:grid-cols-[minmax(0,1fr)_20rem]";
          const visibility = (
            <span className="inline-flex items-center gap-1.5">
              {isPrivate && <Lock size={11} aria-hidden />}
              {isPrivate ? (tr ? "Özel repo" : "Private repo") : tr ? "Açık kaynak" : "Open source"}
            </span>
          );

          return (
            <li key={project.title} className="border-t border-border-color">
              <details className="group scroll-mt-16" open={idx === 0}>
                <summary className="grid cursor-pointer list-none grid-cols-[2.25rem_minmax(0,1fr)_1.25rem] items-start gap-x-4 py-6 md:grid-cols-[3rem_minmax(0,1fr)_7.5rem_1.25rem] md:py-7 [&::-webkit-details-marker]:hidden">
                  <span className="self-start mt-1">
                    <ProjectIcon name={name.trim()} number={idx + 1} />
                  </span>
                  <span>
                    <span className="block font-display text-[24px] md:text-[30px] leading-[1.1] text-text-primary press-motion group-hover:text-accent-primary">
                      {name}
                      {rest.length > 0 && (
                        <span className="text-text-tertiary"> — {rest.join(" – ")}</span>
                      )}
                    </span>
                    <span className="mt-2 block text-[15px] leading-relaxed text-text-secondary">{project.keyImpact}</span>
                    <span className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs">
                      <span className="text-text-tertiary md:hidden">{visibility}</span>
                      {Demo && (
                        <span className="inline-flex items-center gap-1.5 text-accent-primary">
                          <MousePointerClick size={14} aria-hidden />
                          {tr ? "Etkileşimli demo" : "Interactive demo"}
                        </span>
                      )}
                    </span>
                  </span>
                  <span className="hidden font-mono text-xs text-text-tertiary md:block">{visibility}</span>
                  <Plus
                    size={18}
                    aria-hidden
                    className="self-center text-text-tertiary transition-[rotate] duration-300 ease-settle group-open:rotate-45"
                  />
                </summary>

                <div className={`grid items-start gap-6 pb-8 lg:gap-10 ${columns}`}>
                  <ProjectPreview name={name.trim()} tr={tr} />
                  <div className="grid content-start gap-5 only:col-span-full">
                    <p className="text-[16px] leading-relaxed text-text-secondary">{project.description}</p>
                    {Demo && <Demo tr={tr} />}
                    <p className="font-mono text-xs leading-relaxed text-text-tertiary">{project.techStack.join(" / ")}</p>
                    <div className="flex flex-wrap gap-x-6 gap-y-2">
                      {project.liveLink && <RowLink href={project.liveLink}>{tr ? "Canlı gör" : "Visit"}</RowLink>}
                      {/* Private repos never expose a code link, even if one was saved. */}
                      {project.githubLink && !isPrivate && (
                        <RowLink href={project.githubLink}>{tr ? "Kodu incele" : "View code"}</RowLink>
                      )}
                      {project.caseStudyLink && (
                        <RowLink href={project.caseStudyLink} external={false}>
                          {tr ? "Detaylar" : "Case study"}
                        </RowLink>
                      )}
                    </div>
                  </div>
                </div>
              </details>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
