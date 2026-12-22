export type ProjectStatus =
  | "Completed"
  | "In development"
  | "Academic project"
  | "Coming soon";

export interface ProjectImage {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  slug: string;
  title: string;
  status: ProjectStatus;
  tags: string[];
  /** One sentence for the project card. */
  blurb: string;
  /** Longer description for the project page. */
  about: string;
  features: string[];
  /** Optional honest note, for example "Not deployed yet". */
  note?: string;
  links: ProjectLink[];
  /** The first image is the cover image. */
  images: ProjectImage[];
}

/** 1 = Familiar, 2 = Basic, 3 = Intermediate, 4 = Proficient */
export type SkillLevel = 1 | 2 | 3 | 4;

export interface Skill {
  name: string;
  level: SkillLevel;
  /** Overrides the default level label when the level is between two. */
  label?: string;
}

export interface SkillCategory {
  name: string;
  skills: Skill[];
}

export interface Service {
  title: string;
  description: string;
  status: "Available" | "In development";
}

export interface TimelineEntry {
  title: string;
  description: string;
}
