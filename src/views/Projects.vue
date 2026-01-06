<template>
  <div class="projects">
    <div class="container">
      <header class="projects-header">
        <h1 class="page-title">My Projects</h1>
        <p class="page-description">
          A showcase of enterprise applications, automation frameworks, and
          full-stack projects I've built with Vue, React, Node.js, and modern
          tooling.
        </p>
      </header>

      <!-- Filter Section -->
      <div class="filters">
        <button
          v-for="tag in allTags"
          :key="tag"
          @click="toggleFilter(tag)"
          :class="{ active: selectedTags.includes(tag) }"
          class="filter-btn"
          :aria-pressed="selectedTags.includes(tag)"
        >
          {{ tag }}
        </button>
        <button
          v-if="selectedTags.length > 0"
          @click="clearFilters"
          class="clear-btn"
        >
          Clear All
        </button>
      </div>

      <!-- Projects Grid -->
      <div class="projects-grid">
        <TransitionGroup name="project-list">
          <ProjectCard
            v-for="project in filteredProjects"
            :key="project.id"
            :project="project"
          />
        </TransitionGroup>
      </div>

      <!-- No Results Message -->
      <div v-if="filteredProjects.length === 0" class="no-results">
        <p>No projects found matching your filters.</p>
        <button @click="clearFilters" class="btn-primary">Clear Filters</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from "vue";
import ProjectCard from "../components/ProjectCard.vue";
import { projects } from "../data/projects";

const selectedTags = ref<string[]>([]);

// Get all unique tags from projects
const allTags = computed(() => {
  const tags = new Set<string>();
  projects.forEach((project) => {
    project.tags.forEach((tag) => tags.add(tag));
  });
  return Array.from(tags).sort();
});

// Filter projects based on selected tags
const filteredProjects = computed(() => {
  if (selectedTags.value.length === 0) {
    return projects;
  }
  return projects.filter((project) =>
    selectedTags.value.some((tag) => project.tags.includes(tag))
  );
});

const toggleFilter = (tag: string) => {
  const index = selectedTags.value.indexOf(tag);
  if (index > -1) {
    selectedTags.value.splice(index, 1);
  } else {
    selectedTags.value.push(tag);
  }
};

const clearFilters = () => {
  selectedTags.value = [];
};
</script>

<style scoped>
.projects {
  min-height: calc(100vh - 140px);
  padding: 3rem 2rem;
  background: linear-gradient(180deg, #0a0a0a 0%, #0f0f0f 50%, #0a0a0a 100%);
}

.container {
  max-width: 1400px;
  margin: 0 auto;
}

.projects-header {
  text-align: center;
  margin-bottom: 3rem;
}

.page-title {
  color: #42b883;
  margin-bottom: 1rem;
  animation: fadeInDown 0.6s ease-out;
}

@keyframes fadeInDown {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.page-description {
  font-size: 1.25rem;
  color: rgba(255, 255, 255, 0.7);
  max-width: 700px;
  margin: 0 auto;
  animation: fadeIn 0.8s ease-out 0.2s both;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

/* Filters */
.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  justify-content: center;
  margin-bottom: 3rem;
  animation: fadeIn 1s ease-out 0.4s both;
}

.filter-btn {
  padding: 0.5rem 1.25rem;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: rgba(255, 255, 255, 0.8);
  border-radius: 24px;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.3s ease;
}

.filter-btn:hover {
  background: rgba(66, 184, 131, 0.1);
  border-color: #42b883;
  color: #42b883;
  transform: translateY(-2px);
}

.filter-btn.active {
  background: #42b883;
  border-color: #42b883;
  color: white;
}

.clear-btn {
  padding: 0.5rem 1.25rem;
  background: rgba(220, 38, 38, 0.1);
  border: 1px solid rgba(220, 38, 38, 0.3);
  color: #ef4444;
  border-radius: 24px;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.3s ease;
}

.clear-btn:hover {
  background: rgba(220, 38, 38, 0.2);
  border-color: #ef4444;
  transform: translateY(-2px);
}

/* Projects Grid */
.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 2rem;
  animation: fadeIn 1.2s ease-out 0.6s both;
}

/* Transition animations */
.project-list-move,
.project-list-enter-active,
.project-list-leave-active {
  transition: all 0.5s ease;
}

.project-list-enter-from {
  opacity: 0;
  transform: translateY(30px);
}

.project-list-leave-to {
  opacity: 0;
  transform: scale(0.9);
}

.project-list-leave-active {
  position: absolute;
}

/* No Results */
.no-results {
  text-align: center;
  padding: 4rem 2rem;
  animation: fadeIn 0.5s ease-out;
}

.no-results p {
  font-size: 1.25rem;
  color: rgba(255, 255, 255, 0.6);
  margin-bottom: 1.5rem;
}

.btn-primary {
  background: #42b883;
  color: white;
  border: 2px solid #42b883;
  padding: 0.75rem 2rem;
}

.btn-primary:hover {
  background: #35a372;
  border-color: #35a372;
}

@media (max-width: 768px) {
  .projects {
    padding: 2rem 1rem;
  }

  .page-title {
    font-size: 2rem;
  }

  .page-description {
    font-size: 1rem;
  }

  .filters {
    gap: 0.75rem;
  }

  .filter-btn,
  .clear-btn {
    font-size: 0.85rem;
    padding: 0.4rem 1rem;
  }

  .projects-grid {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .page-title,
  .page-description,
  .filters,
  .projects-grid {
    animation: none;
  }

  .project-list-move,
  .project-list-enter-active,
  .project-list-leave-active {
    transition: none;
  }
}
</style>
