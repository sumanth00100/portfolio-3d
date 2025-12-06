import type { Project } from '../types';

export const projects: Project[] = [
  {
    id: '1',
    title: 'Loan Audit Portal',
    description: 'Enterprise Vue 3 + TypeScript application for pre-close and post-close loan audits. Features workflow UI, complex forms, validations, audit rule visibility, and clean layouts. Improved review flow and reduced manual effort.',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop',
    tags: ['Vue 3', 'TypeScript', 'REST APIs', 'Complex Forms'],
    featured: true,
  },
  {
    id: '2',
    title: 'Microservices Ticket System',
    description: 'Full-stack ticketing system with React/Vue UI and Node.js microservices. Features ticket creation, notifications, auth service, and event-driven updates using Kafka. Deployed on Kubernetes (EKS).',
    image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&h=600&fit=crop',
    tags: ['React', 'Node.js', 'Kafka', 'PostgreSQL', 'Kubernetes'],
    github: 'https://github.com/sumanth00100',
    featured: true,
  },
  {
    id: '3',
    title: 'E2E Test Automation Framework',
    description: 'Comprehensive Playwright + TypeScript automation framework with stable locators, reusable helpers, and reduced flaky tests. Improved UI test coverage and reliability for production applications.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
    tags: ['Playwright', 'TypeScript', 'Test Automation', 'E2E'],
    github: 'https://github.com/sumanth00100',
    featured: true,
  },
  {
    id: '4',
    title: 'Mortgage Pricing Portal',
    description: 'Vue 3 pricing workflow application integrated with multiple backend services. Complex data mapping, real-time calculations, and production debugging support.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
    tags: ['Vue 3', 'TypeScript', 'Microservices', 'API Integration'],
  },
  {
    id: '5',
    title: 'Component Library',
    description: 'Reusable Vue 3 component library with TypeScript support, accessibility features, and comprehensive documentation. Used across multiple enterprise applications.',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=600&fit=crop',
    tags: ['Vue 3', 'TypeScript', 'Component Design', 'Accessibility'],
    github: 'https://github.com/sumanth00100',
  },
  {
    id: '6',
    title: 'Real-time Dashboard',
    description: 'Interactive dashboard with live data updates, charts, and analytics. Built with React and WebSocket integration for real-time notifications.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
    tags: ['React', 'TypeScript', 'WebSocket', 'Data Visualization'],
  },
];
