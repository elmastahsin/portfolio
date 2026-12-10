"use client";

import React from "react";
import Section from "../ui/Section";
import Reveal from "../ui/Reveal";
import { useProfile } from "../ProfileContext";
import { useLanguage } from "../LanguageContext";
import { translations } from "@/data/profile";
import { ArrowUpRight, Lock } from "lucide-react";

function TileLink({ href, external = true, children }: { href: string; external?: boolean; children: React.ReactNode }) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group inline-flex items-center gap-0.5 text-[15px] text-accent-primary hover:underline underline-offset-4"
    >
      {children}
      <ArrowUpRight size={15} className="press-motion group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </a>
  );
}

export default function Projects() {
  const { profile } = useProfile();
  const { projects } = profile;
  const { language } = useLanguage();
  const tSections = translations[language].sections;

  return (
    <Section id="projects" title={tSections.projectsTitle} subtitle={tSections.projectsSubtitle}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {projects.map((project, idx) => (
          <Reveal key={project.title} delay={(idx % 2) * 80} className="flex">
                        <article className="press-motion flex flex-1 flex-col rounded-xl border border-border-color bg-bg-secondary p-7 md:p-8 hover:border-text-tertiary">
              <div className="flex items-center justify-between gap-4 font-mono text-xs text-text-tertiary">
                <span>{String(idx + 1).padStart(2, "0")}</span>
                {project.visibility === "private" ? (
                  <span className="inline-flex items-center gap-1.5">
                    <Lock size={12} aria-hidden />
                    {language === "tr" ? "Özel repo" : "Private repo"}
                  </span>
                ) : (
                  <span>{language === "tr" ? "Açık kaynak" : "Open source"}</span>
                )}
              </div>

              <h3 className="mt-5 font-display font-medium text-[26px] leading-[1.15] text-text-primary">
                {project.title}
              </h3>

              <p className="mt-4 text-[16px] leading-relaxed text-text-secondary">
                {project.description}
              </p>

              <p className="mt-4 border-l-2 border-accent-primary pl-3 text-[15px] leading-relaxed text-text-primary">
                {project.keyImpact}
              </p>

              <p className="mt-6 font-mono text-xs leading-relaxed text-text-tertiary">{project.techStack.join(" / ")}</p>

              <div className="mt-auto pt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
                {project.liveLink && (
                  <TileLink href={project.liveLink}>{language === "tr" ? "Canlı gör" : "Visit"}</TileLink>
                )}
                {/* Private repos never expose a code link, even if one was saved. */}
                {project.githubLink && project.visibility !== "private" && (
                  <TileLink href={project.githubLink}>{language === "tr" ? "Kodu incele" : "View code"}</TileLink>
                )}
                {project.caseStudyLink && (
                  <TileLink href={project.caseStudyLink} external={false}>
                    {language === "tr" ? "Detaylar" : "Case study"}
                  </TileLink>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
