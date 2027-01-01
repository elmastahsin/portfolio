import type { Project } from "@/data/profile";
import { drawings, shelfLine } from "@/lib/drawings";
import { projectId, projectName } from "@/lib/projects";

export default function ProjectShelf({ projects, tr }: { projects: Project[]; tr: boolean }) {
  return (
    <nav className="shelf" aria-label={tr ? "Projeler" : "Projects"}>
      {projects.map((project) => {
        const name = projectName(project);
        const drawing = drawings[name];
        return (
          <a key={project.title} href={`#${projectId(project)}`}>
            {drawing && (
              <svg className="drawing" viewBox={`0 0 ${drawing.width} 150`} aria-hidden="true">
                {drawing.fills.map(([color, path], i) => (
                  <path key={i} className={`fill-${color}`} transform="translate(4 3)" d={path} />
                ))}
                <path d={drawing.ink} />
                {drawing.front && (
                  <>
                    <path className={`fill-${drawing.front.fill[0]}`} d={drawing.front.fill[1]} />
                    <path d={drawing.front.ink} />
                  </>
                )}
              </svg>
            )}
            <svg className="plank" viewBox="0 0 170 16" preserveAspectRatio="none" aria-hidden="true">
              <path d={shelfLine} />
            </svg>
            <span>{name}</span>
          </a>
        );
      })}
    </nav>
  );
}
