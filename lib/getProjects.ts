import { projectsData } from "../data/projects";

export interface ProjectSlide {
  image?: string;
  title?: string;
  subtitle?: string;
  description?: string;
  /** Process images shown under the text */
  figures?: { src: string; alt: string }[];
  /** Show this step right after the Brief instead of in Process */
  featured?: boolean;
  /** Featured figures stack full width instead of a 2-column grid */
  stack?: boolean;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  type: string;
  year: number;
  role: string;
  client: string;
  location: string;
  status: string;
  link?: string;
  tags: string[];
  cover_color: string;
  featured_image?: string;
  slides?: ProjectSlide[];
  /** Self-hosted final film, e.g. /media/<id>/film.mp4 */
  film?: string;
  /** Short muted loop shown on the home page */
  loop?: string;
  stills?: string[];
  extra_films?: { src: string; poster?: string; title: string }[];
  hidden?: boolean;
  /** "archviz" lists the project under Architectural Visualizations instead of Work */
  section?: "archviz";
  /** Award the project won, shown on its card and page */
  award?: string;
}

export function getProjects(): Project[] {
  return (projectsData.projects as Project[]).filter((p) => !p.hidden);
}

export function getWorkProjects(): Project[] {
  return getProjects().filter((p) => p.section !== "archviz");
}

/** The Archviz section, its page and its menu link only show when this is not empty. */
export function getArchvizProjects(): Project[] {
  return getProjects().filter((p) => p.section === "archviz");
}

export function getProjectById(id: string): Project | undefined {
  return getProjects().find((p) => p.id === id);
}
