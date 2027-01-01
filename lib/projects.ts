import { profileDataEn, type Project } from "@/data/profile";

export const projectName = (project: Project) => project.title.split(" – ")[0].trim();

/** Anchor for a project, e.g. "Varlık – ..." becomes "varlik". */
export const projectId = (project: Project) =>
  projectName(project)
    .replace(/ı/g, "i")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-");

export function galleryProjects(projects: Project[]) {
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
