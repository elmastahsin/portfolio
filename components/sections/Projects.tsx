"use client";

import React from "react";
import { ProjectIcon, ProjectPreview } from "./ProjectVisual";
import Section from "../ui/Section";
import { RestaurantDemo, ReminderDemo } from "./ProjectDemo";
import { useProfile } from "../ProfileContext";
import { useLanguage } from "../LanguageContext";
import { translations } from "@/data/profile";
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

// Projects read as an index: one scannable row each, details open in place.
export default function Projects() {
  const { profile } = useProfile();
  const { projects } = profile;
  const { language } = useLanguage();
  const tSections = translations[language].sections;
  const tr = language === "tr";

  return (
    <Section id="projects" title={tSections.projectsTitle} subtitle={tSections.projectsSubtitle}>
      <ol className="border-b border-border-color">
        {projects.map((project, idx) => {
          const isPrivate = project.visibility === "private";
          const [name, ...rest] = project.title.split(" – ");
          const Demo = demos.get(name.trim());
          const visibility = (
            <span className="inline-flex items-center gap-1.5">
              {isPrivate && <Lock size={11} aria-hidden />}
              {isPrivate ? (tr ? "Özel repo" : "Private repo") : tr ? "Açık kaynak" : "Open source"}
            </span>
          );

          return (
            <li key={project.title} className="border-t border-border-color">
              <details className="group" open={idx === 0}>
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

                <div className="grid gap-6 pb-8 md:grid-cols-[minmax(0,1fr)_14rem] md:gap-12 md:pl-[4rem] md:pr-[2.5rem]">
                  <div className="grid content-start gap-5">
                    <p className="text-[16px] leading-relaxed text-text-secondary">{project.description}</p>
                    {Demo && <Demo tr={tr} />}
                  </div>
                  <div className="flex flex-col gap-5">
                    <ProjectPreview name={name.trim()} tr={tr} />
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
