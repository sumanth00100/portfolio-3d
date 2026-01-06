<template>
  <div class="home">
    <!-- Hero Section with 3D Background -->
    <section class="hero-section">
      <CodeToUIHero />
      <div class="hero-content">
        <h1 class="hero-title">
          Hi, I'm <span class="highlight">Sumanth Reddy</span>
        </h1>
        <p class="hero-subtitle">Frontend-Focused Full-Stack Engineer</p>
        <p class="hero-description">
          4+ years building performance-critical web apps with React, Vue &
          TypeScript. Specialized in creating exceptional user experiences with modern
          frontend frameworks, backed by robust cloud-native systems (AWS EKS), CI/CD,
          and test automation. I craft pixel-perfect, scalable UIs that serve thousands of users.
        </p>
        <div class="hero-cta">
          <router-link to="/projects">
            <button class="btn-primary">View My Work</button>
          </router-link>
          <router-link to="/contact">
            <button class="btn-secondary">Get In Touch</button>
          </router-link>
        </div>
      </div>
      <div class="scroll-indicator" aria-hidden="true">
        <div class="scroll-arrow"></div>
      </div>
    </section>

    <!-- Skills Section -->
    <section class="skills-section">
      <div class="container">
        <h2 class="section-title">Skills & Technologies</h2>
        <div class="skills-grid">
          <div
            v-for="category in skillsByCategory"
            :key="category.name"
            class="skill-category"
          >
            <h3 class="category-title">{{ category.name }}</h3>
            <div class="skills-list">
              <SkillBadge
                v-for="skill in category.skills"
                :key="skill.name"
                :skill="skill"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Featured Projects Section -->
    <section class="featured-projects-section">
      <div class="container">
        <h2 class="section-title">Featured Projects</h2>
        <div class="projects-grid">
          <ProjectCard
            v-for="project in featuredProjects"
            :key="project.id"
            :project="project"
          />
        </div>
        <div class="view-all-container">
          <router-link to="/projects">
            <button class="btn-primary">View All Projects</button>
          </router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import CodeToUIHero from "../components/CodeToUIHero.vue";
import SkillBadge from "../components/SkillBadge.vue";
import ProjectCard from "../components/ProjectCard.vue";
import { skills } from "../data/skills";
import { projects } from "../data/projects";

const featuredProjects = computed(() =>
  projects.filter((p) => p.featured).slice(0, 3)
);

const skillsByCategory = computed(() => {
  const categories = {
    frontend: "Frontend",
    backend: "Backend & APIs",
    tools: "Cloud & DevOps",
  };

  return Object.entries(categories).map(([key, name]) => ({
    name,
    skills: skills.filter((s) => s.category === key),
  }));
});
</script>

<style scoped>
.home {
  width: 100%;
}

/* Hero Section */
.hero-section {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.hero-content {
  position: relative;
  z-index: 10;
  text-align: center;
  padding: 2rem;
  max-width: 900px;
  animation: fadeInUp 1s ease-out;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.hero-title {
  font-size: clamp(2.5rem, 6vw, 4.5rem);
  margin-bottom: 1rem;
  font-weight: 700;
  animation: fadeInUp 1s ease-out 0.2s both;
}

.highlight {
  color: #42b883;
  background: linear-gradient(135deg, #42b883 0%, #35a372 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.hero-subtitle {
  font-size: clamp(1.25rem, 3vw, 2rem);
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 1.5rem;
  font-weight: 500;
  animation: fadeInUp 1s ease-out 0.4s both;
}

.hero-description {
  font-size: clamp(1rem, 2vw, 1.25rem);
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: 2.5rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
  animation: fadeInUp 1s ease-out 0.6s both;
}

.hero-cta {
  display: flex;
  gap: 1.5rem;
  justify-content: center;
  flex-wrap: wrap;
  animation: fadeInUp 1s ease-out 0.8s both;
}

.btn-primary {
  background: #42b883;
  color: white;
  border: 2px solid #42b883;
}

.btn-primary:hover {
  background: #35a372;
  border-color: #35a372;
}

.btn-secondary {
  background: transparent;
  color: #42b883;
  border: 2px solid #42b883;
}

.btn-secondary:hover {
  background: #42b883;
  color: white;
}

.scroll-indicator {
  position: absolute;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  animation: bounce 2s infinite;
}

@keyframes bounce {
  0%,
  20%,
  50%,
  80%,
  100% {
    transform: translateX(-50%) translateY(0);
  }
  40% {
    transform: translateX(-50%) translateY(-10px);
  }
  60% {
    transform: translateX(-50%) translateY(-5px);
  }
}

.scroll-arrow {
  width: 24px;
  height: 24px;
  border-left: 2px solid #42b883;
  border-bottom: 2px solid #42b883;
  transform: rotate(-45deg);
}

/* Sections */
.skills-section,
.featured-projects-section {
  padding: 5rem 2rem;
  background: linear-gradient(180deg, #0a0a0a 0%, #0f0f0f 100%);
}

.featured-projects-section {
  background: linear-gradient(180deg, #0f0f0f 0%, #0a0a0a 100%);
}

.container {
  max-width: 1400px;
  margin: 0 auto;
}

.section-title {
  text-align: center;
  margin-bottom: 3rem;
  color: #42b883;
  position: relative;
  display: inline-block;
  left: 50%;
  transform: translateX(-50%);
}

.section-title::after {
  content: "";
  position: absolute;
  bottom: -10px;
  left: 0;
  width: 100%;
  height: 3px;
  background: linear-gradient(90deg, transparent, #42b883, transparent);
}

/* Skills Grid */
.skills-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 3rem;
}

.skill-category {
  background: rgba(255, 255, 255, 0.03);
  padding: 2rem;
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 0.3s ease;
}

.skill-category:hover {
  background: rgba(255, 255, 255, 0.05);
  border-color: rgba(66, 184, 131, 0.3);
  transform: translateY(-4px);
}

.category-title {
  color: #42b883;
  margin-bottom: 1.5rem;
  font-size: 1.5rem;
  text-align: center;
}

.skills-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 1rem;
}

/* Projects Grid */
.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
}

.view-all-container {
  text-align: center;
}

@media (max-width: 768px) {
  .hero-section {
    min-height: 90vh;
  }

  .hero-cta {
    flex-direction: column;
    align-items: center;
  }

  .hero-cta button {
    width: 100%;
    max-width: 300px;
  }

  .skills-section,
  .featured-projects-section {
    padding: 3rem 1rem;
  }

  .skills-grid {
    grid-template-columns: 1fr;
    gap: 2rem;
  }

  .skills-list {
    grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
  }

  .projects-grid {
    grid-template-columns: 1fr;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hero-content,
  .hero-title,
  .hero-subtitle,
  .hero-description,
  .hero-cta {
    animation: none;
  }

  .scroll-indicator {
    animation: none;
  }
}
</style>
