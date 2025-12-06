import type { Skill } from '../types';

export const skills: Skill[] = [
  // Frontend
  { name: 'Vue 3', category: 'frontend', level: 5 },
  { name: 'React', category: 'frontend', level: 5 },
  { name: 'TypeScript', category: 'frontend', level: 5 },
  { name: 'JavaScript (ES6+)', category: 'frontend', level: 5 },
  { name: 'HTML/CSS', category: 'frontend', level: 5 },
  { name: 'Component Design', category: 'frontend', level: 5 },
  { name: 'Responsive UI', category: 'frontend', level: 5 },
  { name: 'Accessibility', category: 'frontend', level: 4 },
  { name: 'Forms & Validation', category: 'frontend', level: 5 },
  
  // Backend
  { name: 'Node.js/Express', category: 'backend', level: 4 },
  { name: '.NET Core', category: 'backend', level: 4 },
  { name: 'REST APIs', category: 'backend', level: 5 },
  { name: 'PostgreSQL', category: 'backend', level: 4 },
  { name: 'MongoDB', category: 'backend', level: 3 },
  { name: 'Kafka', category: 'backend', level: 3 },
  { name: 'Microservices', category: 'backend', level: 4 },
  
  // Testing & DevOps
  { name: 'Playwright', category: 'tools', level: 5 },
  { name: 'E2E Testing', category: 'tools', level: 5 },
  { name: 'Git', category: 'tools', level: 5 },
  { name: 'Docker', category: 'tools', level: 4 },
  { name: 'Kubernetes (EKS)', category: 'tools', level: 3 },
  { name: 'CI/CD', category: 'tools', level: 4 },
];
