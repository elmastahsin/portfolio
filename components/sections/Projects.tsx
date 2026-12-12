"use client";

import Section from "../ui/Section";
import { useProfile } from "../ProfileContext";
import { useLanguage } from "../LanguageContext";
import { ArrowUpRight, ChevronDown, Code2, Lock } from "lucide-react";

function ProjectLink({ href, external = true, children }: { href: string; external?: boolean; children: React.ReactNode }) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="inline-flex items-center gap-1 text-sm font-medium text-accent-primary hover:underline underline-offset-4"
    >
      {children}
      <ArrowUpRight size={15} aria-hidden="true" />
    </a>
  );
}

export default function Projects() {
  const { profile } = useProfile();
  const { language } = useLanguage();
  const tr = language === "tr";
  const { projects, socials } = profile;

  if (!projects.length) return null;

  return (
    <Section id="projects" title={tr ? "Projeler" : "Projects"}>
      <div className="grid gap-4 md:grid-cols-2">
        {projects.map((project) => {
          const isPrivate = project.visibility === "private";
          const [name, ...descriptor] = project.title.split(" – ");
          const publicCode = !isPrivate && project.githubLink;
          const hasLinks = project.liveLink || publicCode || project.caseStudyLink;
          const VisibilityIcon = isPrivate ? Lock : Code2;

          return (
            <article key={project.title} className="portfolio-project">
              <div className="mb-4 flex items-center justify-between gap-4">
                {project.techStack[0] && <span className="portfolio-project-tech">{project.techStack[0]}</span>}
                <span className="ml-auto inline-flex items-center gap-1.5 text-xs text-text-secondary">
                  <VisibilityIcon size={14} aria-hidden="true" />
                  {isPrivate ? (tr ? "Özel depo" : "Private repo") : (tr ? "Açık kaynak" : "Open source")}
                </span>
              </div>
              <h3 className="text-[1.6rem] font-semibold leading-tight tracking-tight text-text-primary">{name || project.title}</h3>
              {descriptor.length > 0 && (
                <p className="mt-1 text-sm font-medium text-text-primary">{descriptor.join(" – ")}</p>
              )}
              {project.keyImpact && <p className="mt-3 text-sm leading-relaxed text-text-secondary">{project.keyImpact}</p>}

              <div className="mt-auto pt-5">
                {hasLinks && (
                  <div className="flex flex-wrap gap-x-5 gap-y-2 pb-4">
                    {project.liveLink && <ProjectLink href={project.liveLink}>{tr ? "Canlı gör" : "Visit project"}</ProjectLink>}
                    {publicCode && <ProjectLink href={publicCode}>{tr ? "Kodu incele" : "View code"}</ProjectLink>}
                    {project.caseStudyLink && (
                      <ProjectLink href={project.caseStudyLink} external={false}>
                        {tr ? "Proje incelemesi" : "Case study"}
                      </ProjectLink>
                    )}
                  </div>
                )}
                <details className="group border-t border-border-color">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 pt-3 text-sm font-medium text-text-secondary hover:text-text-primary [&::-webkit-details-marker]:hidden">
                    {tr ? "Proje ayrıntıları" : "Project details"}
                    <ChevronDown size={17} aria-hidden="true" className="transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-text-secondary">{project.description}</p>
                  {project.techStack.length > 0 && (
                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {project.techStack.map((tech, index) => (
                        <li key={`${tech}-${index}`} className="rounded-full bg-bg-tertiary px-2.5 py-1 text-xs text-text-secondary">{tech}</li>
                      ))}
                    </ul>
                  )}
                </details>
              </div>
            </article>
          );
        })}
      </div>
      {socials.github && (
        <p className="mt-6">
          <ProjectLink href={socials.github}>{tr ? "GitHub profili" : "GitHub profile"}</ProjectLink>
        </p>
      )}
    </Section>
  );
}
