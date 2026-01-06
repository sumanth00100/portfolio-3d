export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  link?: string;
  github?: string;
  featured?: boolean;
}

export interface Skill {
  name: string;
  category: "frontend" | "backend" | "tools" | "other";
  level: number; // 1-5
}

export interface TimelineItem {
  year: string;
  title: string;
  company?: string;
  description: string;
  type: "education" | "work" | "achievement";
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}
