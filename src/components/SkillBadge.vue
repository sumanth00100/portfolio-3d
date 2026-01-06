<template>
  <div class="skill-badge">
    <div class="skill-name">{{ skill.name }}</div>
    <div
      class="skill-level"
      :aria-label="`Skill level: ${skill.level} out of 5`"
    >
      <div
        v-for="i in 5"
        :key="i"
        class="skill-dot"
        :class="{ active: i <= skill.level }"
      ></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Skill } from "../types";

defineProps<{
  skill: Skill;
}>();
</script>

<style scoped>
.skill-badge {
  padding: 1rem 1.5rem;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 0.3s ease;
  text-align: center;
}

.skill-badge:hover {
  background: rgba(66, 184, 131, 0.1);
  border-color: #42b883;
  transform: translateY(-4px);
}

.skill-name {
  font-weight: 600;
  margin-bottom: 0.5rem;
  color: #fff;
}

.skill-level {
  display: flex;
  gap: 0.25rem;
  justify-content: center;
}

.skill-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.2);
  transition: all 0.3s ease;
}

.skill-dot.active {
  background: #42b883;
  box-shadow: 0 0 8px rgba(66, 184, 131, 0.5);
}

@media (max-width: 768px) {
  .skill-badge {
    padding: 0.75rem 1rem;
  }
}
</style>
