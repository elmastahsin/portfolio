"use client";

import { ArrowUpRight, Lock, Plus } from "lucide-react";
import type { Project } from "@/data/profile";
import Section from "../ui/Section";
import { useProfile } from "../ProfileContext";
import { useLanguage } from "../LanguageContext";
import { RestaurantDemo, ReminderDemo } from "./ProjectDemo";

function ProjectBody({ project, tr }: { project: Project; tr: boolean }) {
  const isPrivate = project.visibility === "private";
  return (
    <div className="work-body">
      <p>{project.description}</p>
      {project.keyImpact && <p className="work-impact">{project.keyImpact}</p>}
      <ul>
        {project.techStack.map((tech) => <li key={tech}>{tech}</li>)}
      </ul>
      <div className="work-links">
        {project.liveLink && (
          <a href={project.liveLink} target="_blank" rel="noopener noreferrer">
            {tr ? "Projeyi aç" : "View project"} <ArrowUpRight size={17} />
          </a>
        )}
        {!isPrivate && project.githubLink && (
          <a href={project.githubLink} target="_blank" rel="noopener noreferrer">
            {tr ? "Kodu incele" : "View code"} <ArrowUpRight size={17} />
          </a>
        )}
        {project.caseStudyLink && (
          <a href={project.caseStudyLink}>{tr ? "İnceleme" : "Case study"} <ArrowUpRight size={17} /></a>
        )}
        {isPrivate && <span><Lock size={13} /> {tr ? "Özel depo" : "Private repo"}</span>}
      </div>
    </div>
  );
}

const demos = new Map([
  ["Gurme", RestaurantDemo],
  ["Todo Pay", ReminderDemo],
]);

export default function Projects() {
  const { profile } = useProfile();
  const { language } = useLanguage();
  const tr = language === "tr";
  const { projects } = profile;

  if (!projects.length) return null;

  const work = projects.map((project) => {
    const [name, ...description] = project.title.split(" – ");
    return { project, name, description: description.join(" – "), Demo: demos.get(name.trim()) };
  });
  const archive = work.filter((item) => !item.Demo);

  return (
    <Section id="projects" title={tr ? "Projeler" : "Selected work"}>
      {work.map(({ project, name, description, Demo }) => Demo && (
        <article className="feature" key={project.title}>
          <Demo tr={tr} />
          <div className="feature-copy">
            <h3>{name}</h3>
            <p className="feature-description">{description}</p>
            <ProjectBody project={project} tr={tr} />
          </div>
        </article>
      ))}
      {archive.length > 0 && (
        <div className="archive">
          <h3>{tr ? "Proje arşivi" : "Project archive"}</h3>
          {archive.map(({ project, name, description }) => (
            <details key={project.title}>
              <summary>
                <strong>{name}</strong>
                <span>{description}</span>
                <Plus size={22} aria-hidden="true" />
              </summary>
              <ProjectBody project={project} tr={tr} />
            </details>
          ))}
        </div>
      )}
    </Section>
  );
}
