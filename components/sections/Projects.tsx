"use client";

import { ProjectPreview } from "./ProjectVisual";
import { RestaurantDemo, ReminderDemo } from "./ProjectDemo";
import Section from "../ui/Section";
import { useProfile } from "../ProfileContext";
import { useLanguage } from "../LanguageContext";
import { translations } from "@/data/profile";
import { galleryProjects, projectId, projectName } from "@/lib/projects";

const demos = new Map([
  ["Gurme", RestaurantDemo],
  ["Todo Pay", ReminderDemo],
]);

export default function Projects() {
  const { profile } = useProfile();
  const { language } = useLanguage();
  const tr = language === "tr";

  return (
    <Section id="projects" title={translations[language].sections.projectsTitle}>
      <ol className="projects">
        {galleryProjects(profile.projects).map((project) => {
          const name = projectName(project);
          const subtitle = project.title.split(" – ").slice(1).join(" – ");
          const Demo = demos.get(name);
          const isPrivate = project.visibility === "private";
          return (
            <li key={project.title} id={projectId(project)}>
              <div className="project-text">
                <h3>{name}</h3>
                {subtitle && <p className="lead">{subtitle}</p>}
                <p>{project.description}</p>
                <p>{project.keyImpact}</p>
                <p className="quiet">{project.techStack.join(", ")}</p>
                <div className="links">
                  {project.liveLink && (
                    <a href={project.liveLink} target="_blank" rel="noopener noreferrer">{tr ? "Canlı gör" : "Visit"}</a>
                  )}
                  {/* Private repos never expose a code link, even if one was saved. */}
                  {project.githubLink && !isPrivate && (
                    <a href={project.githubLink} target="_blank" rel="noopener noreferrer">{tr ? "Kodu incele" : "View code"}</a>
                  )}
                  {project.caseStudyLink && <a href={project.caseStudyLink}>{tr ? "Detaylar" : "Case study"}</a>}
                  {isPrivate && <span className="quiet">{tr ? "Özel repo" : "Private repo"}</span>}
                </div>
              </div>
              <div className="project-media">
                <ProjectPreview name={name} tr={tr} />
                {Demo && <Demo tr={tr} />}
              </div>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
