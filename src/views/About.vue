<template>
  <div class="about">
    <div class="container">
      <!-- Hero Section -->
      <header class="about-header">
        <div class="profile-image">
          <div class="image-placeholder">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="100"
              height="100"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
              <circle cx="12" cy="7" r="4"></circle>
            </svg>
          </div>
        </div>
        <h1 class="page-title">About Me</h1>
        <p class="intro-text">
          Frontend-Focused Full-Stack Engineer with 4+ years of experience crafting
          exceptional user experiences with React, Vue, and TypeScript. Specialized in
          building performance-critical, accessible web applications backed by modern
          cloud-native architectures (.NET Core, Node.js, AWS EKS). Proven track record
          of improving UI performance, reducing development time, and creating scalable
          component systems that serve thousands of users daily.
        </p>
      </header>

      <!-- Story Section -->
      <section class="story-section">
        <h2 class="section-title">My Story</h2>
        <div class="story-content">
          <p>
            I'm a Frontend-Focused Full-Stack Engineer with 4+ years of experience
            crafting modern, high-performance web applications. Currently at CrossCountry
            Mortgage, I lead frontend architecture and development using Vue 3, React, and
            TypeScript, creating intuitive user interfaces backed by .NET Core APIs and
            MongoDB—serving 6,000+ loan officers daily.
          </p>
          <p>
            My passion lies in creating exceptional user experiences. I've designed and built
            accessible Storybook component libraries that reduced UI development time by 30%,
            integrated FreddieMac AI-powered OCR with seamless frontend workflows that cut W-2
            verification time by 70% (from ~30 min to under 10 min), and architected responsive,
            pixel-perfect interfaces that delight users. I've automated E2E testing with Playwright,
            covering 70% of core UI workflows, and improved production reliability by 35% through
            proactive Dynatrace monitoring.
          </p>
          <p>
            Before CrossCountry, I built enterprise React applications at Infor supporting 60,000+
            FSM users with Java and Spring Boot backends, and led frontend development at Ridhan
            Technologies where I crafted a healthcare platform's UI that achieved 40% user engagement
            growth. I'm passionate about modern frontend frameworks, design systems, accessibility,
            performance optimization, and building beautiful interfaces backed by scalable architecture.
          </p>
        </div>
      </section>

      <!-- Timeline Section -->
      <section class="timeline-section">
        <h2 class="section-title">Professional Journey</h2>
        <div class="timeline">
          <div
            v-for="(item, index) in timeline"
            :key="index"
            class="timeline-item"
            :class="`timeline-${item.type}`"
          >
            <div class="timeline-marker">
              <span class="timeline-icon">
                <svg
                  v-if="item.type === 'work'"
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
                  <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
                </svg>
                <svg
                  v-else-if="item.type === 'education'"
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
                  <path d="M6 12v5c3 3 9 3 12 0v-5"></path>
                </svg>
                <svg
                  v-else
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                  <polyline points="22 4 12 14.01 9 11.01"></polyline>
                </svg>
              </span>
            </div>
            <div class="timeline-content">
              <span class="timeline-year">{{ item.year }}</span>
              <h3 class="timeline-title">{{ item.title }}</h3>
              <p v-if="item.company" class="timeline-company">
                {{ item.company }}
              </p>
              <p class="timeline-description">{{ item.description }}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- CTA Section -->
      <section class="cta-section">
        <h2>Let's Work Together</h2>
        <p>Interested in collaborating or have a project in mind?</p>
        <div class="cta-buttons">
          <a
            href="/resume.pdf"
            download
            class="resume-btn"
            aria-label="Download resume"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
              <polyline points="7 10 12 15 17 10"></polyline>
              <line x1="12" y1="15" x2="12" y2="3"></line>
            </svg>
            Download Resume
          </a>
          <router-link to="/contact">
            <button class="contact-btn">Get In Touch</button>
          </router-link>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { timeline } from "../data/timeline";
</script>

<style scoped>
.about {
  min-height: calc(100vh - 140px);
  padding: 3rem 2rem;
  background: linear-gradient(180deg, #0a0a0a 0%, #0f0f0f 50%, #0a0a0a 100%);
}

.container {
  max-width: 1000px;
  margin: 0 auto;
}

/* Header */
.about-header {
  text-align: center;
  margin-bottom: 4rem;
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

.profile-image {
  margin-bottom: 2rem;
}

.image-placeholder {
  width: 150px;
  height: 150px;
  margin: 0 auto;
  border-radius: 50%;
  background: rgba(66, 184, 131, 0.1);
  border: 3px solid #42b883;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #42b883;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.image-placeholder:hover {
  transform: scale(1.05);
  box-shadow: 0 0 30px rgba(66, 184, 131, 0.3);
}

.page-title {
  color: #42b883;
  margin-bottom: 1.5rem;
}

.intro-text {
  font-size: 1.25rem;
  color: rgba(255, 255, 255, 0.8);
  line-height: 1.8;
  max-width: 700px;
  margin: 0 auto;
}

/* Story Section */
.story-section {
  margin-bottom: 4rem;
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

.section-title {
  color: #42b883;
  text-align: center;
  margin-bottom: 2rem;
  position: relative;
  display: inline-block;
  left: 50%;
  transform: translateX(-50%);
}

.section-title::after {
  content: "";
  position: absolute;
  bottom: -8px;
  left: 0;
  width: 100%;
  height: 2px;
  background: linear-gradient(90deg, transparent, #42b883, transparent);
}

.story-content {
  background: rgba(255, 255, 255, 0.03);
  padding: 2rem;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.story-content p {
  color: rgba(255, 255, 255, 0.8);
  line-height: 1.8;
  margin-bottom: 1.5rem;
  font-size: 1.1rem;
}

.story-content p:last-child {
  margin-bottom: 0;
}

/* Timeline */
.timeline-section {
  margin-bottom: 4rem;
  animation: fadeIn 1s ease-out 0.4s both;
}

.timeline {
  position: relative;
  padding: 2rem 0;
}

.timeline::before {
  content: "";
  position: absolute;
  left: 30px;
  top: 0;
  bottom: 0;
  width: 2px;
  background: linear-gradient(180deg, transparent, #42b883, transparent);
}

.timeline-item {
  position: relative;
  padding-left: 80px;
  padding-bottom: 3rem;
  animation: slideInLeft 0.5s ease-out both;
}

.timeline-item:nth-child(1) {
  animation-delay: 0.6s;
}
.timeline-item:nth-child(2) {
  animation-delay: 0.7s;
}
.timeline-item:nth-child(3) {
  animation-delay: 0.8s;
}
.timeline-item:nth-child(4) {
  animation-delay: 0.9s;
}
.timeline-item:nth-child(5) {
  animation-delay: 1s;
}

@keyframes slideInLeft {
  from {
    opacity: 0;
    transform: translateX(-30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.timeline-marker {
  position: absolute;
  left: 18px;
  top: 0;
  width: 24px;
  height: 24px;
}

.timeline-icon {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: #42b883;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  box-shadow: 0 0 0 4px #0a0a0a, 0 0 0 6px #42b883;
  position: relative;
  left: -10px;
}

.timeline-content {
  background: rgba(255, 255, 255, 0.03);
  padding: 1.5rem;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 0.3s ease;
}

.timeline-item:hover .timeline-content {
  background: rgba(255, 255, 255, 0.05);
  border-color: rgba(66, 184, 131, 0.3);
  transform: translateX(8px);
}

.timeline-year {
  display: inline-block;
  padding: 0.25rem 0.75rem;
  background: rgba(66, 184, 131, 0.2);
  color: #42b883;
  border-radius: 12px;
  font-size: 0.875rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.timeline-title {
  color: #fff;
  margin: 0.5rem 0;
  font-size: 1.25rem;
}

.timeline-company {
  color: #42b883;
  margin-bottom: 0.5rem;
  font-weight: 500;
}

.timeline-description {
  color: rgba(255, 255, 255, 0.7);
  line-height: 1.6;
}

/* CTA Section */
.cta-section {
  text-align: center;
  padding: 3rem 2rem;
  background: rgba(66, 184, 131, 0.05);
  border-radius: 16px;
  border: 1px solid rgba(66, 184, 131, 0.2);
  animation: fadeIn 1.2s ease-out 1.2s both;
}

.cta-section h2 {
  color: #42b883;
  margin-bottom: 1rem;
}

.cta-section p {
  color: rgba(255, 255, 255, 0.8);
  font-size: 1.125rem;
  margin-bottom: 2rem;
}

.cta-buttons {
  display: flex;
  gap: 1.5rem;
  justify-content: center;
  flex-wrap: wrap;
}

.resume-btn,
.contact-btn {
  padding: 0.875rem 2rem;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  text-decoration: none;
}

.resume-btn {
  background: #42b883;
  color: white;
  border: 2px solid #42b883;
}

.resume-btn:hover {
  background: #35a372;
  border-color: #35a372;
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(66, 184, 131, 0.3);
}

.contact-btn {
  background: transparent;
  color: #42b883;
  border: 2px solid #42b883;
}

.contact-btn:hover {
  background: #42b883;
  color: white;
  transform: translateY(-2px);
}

@media (max-width: 768px) {
  .about {
    padding: 2rem 1rem;
  }

  .intro-text {
    font-size: 1rem;
  }

  .story-content {
    padding: 1.5rem;
  }

  .story-content p {
    font-size: 1rem;
  }

  .timeline::before {
    left: 20px;
  }

  .timeline-item {
    padding-left: 60px;
  }

  .timeline-marker {
    left: 8px;
  }

  .cta-buttons {
    flex-direction: column;
    align-items: center;
  }

  .resume-btn,
  .contact-btn {
    width: 100%;
    max-width: 300px;
    justify-content: center;
  }
}

@media (prefers-reduced-motion: reduce) {
  .about-header,
  .story-section,
  .timeline-section,
  .timeline-item,
  .cta-section {
    animation: none;
  }

  .timeline-item:hover .timeline-content {
    transform: none;
  }
}
</style>
