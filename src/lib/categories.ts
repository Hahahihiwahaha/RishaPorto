import type { ProjectCategory } from "@/data/portfolio";

export const categoryColors: Record<ProjectCategory, string> = {
  "Web & GIS": "#4975FE",
  Mobile: "#9CFCE8",
  "Game Dev": "#EB9EFF",
  "UI/UX": "#8FA7FF",
};

/** Ask the Projects section to open a case study (used by Skills, Terminal, etc.). */
export function openProjectCaseStudy(projectId: string) {
  document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  window.dispatchEvent(new CustomEvent("open-project", { detail: projectId }));
}
