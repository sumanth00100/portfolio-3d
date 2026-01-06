import type { Skill } from "../types";

export const skills: Skill[] = [
  // Frontend
  { name: "Vue 3", category: "frontend", level: 5 },
  { name: "React", category: "frontend", level: 5 },
  { name: "Angular", category: "frontend", level: 4 },
  { name: "TypeScript", category: "frontend", level: 5 },
  { name: "JavaScript (ES6+)", category: "frontend", level: 5 },
  { name: "HTML5/CSS3", category: "frontend", level: 5 },
  { name: "SCSS", category: "frontend", level: 5 },
  { name: "Storybook", category: "frontend", level: 5 },
  { name: "Responsive Design", category: "frontend", level: 5 },
  { name: "Accessibility (WCAG)", category: "frontend", level: 4 },
  { name: "Vite", category: "frontend", level: 5 },
  { name: "Webpack", category: "frontend", level: 4 },

  // Backend
  { name: ".NET Core", category: "backend", level: 5 },
  { name: "Node.js/Express", category: "backend", level: 4 },
  { name: "Java/Spring Boot", category: "backend", level: 4 },
  { name: "RESTful APIs", category: "backend", level: 5 },
  { name: "SOAP APIs", category: "backend", level: 4 },
  { name: "Microservices", category: "backend", level: 5 },
  { name: "WebSockets", category: "backend", level: 4 },
  { name: "Kafka", category: "backend", level: 4 },
  { name: "PostgreSQL", category: "backend", level: 5 },
  { name: "MongoDB", category: "backend", level: 5 },
  { name: "SQL Server", category: "backend", level: 4 },

  // Cloud & DevOps
  { name: "AWS (EKS, EC2, S3)", category: "tools", level: 4 },
  { name: "Docker", category: "tools", level: 5 },
  { name: "Kubernetes (EKS)", category: "tools", level: 4 },
  { name: "CI/CD Pipelines", category: "tools", level: 5 },
  { name: "Azure DevOps", category: "tools", level: 4 },
  { name: "Playwright", category: "tools", level: 5 },
  { name: "Dynatrace", category: "tools", level: 4 },
  { name: "Git/GitHub", category: "tools", level: 5 },
  { name: "Figma/Zeplin", category: "tools", level: 4 },
];
