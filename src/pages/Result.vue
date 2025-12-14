<template>
  <div class="result-page">
    <div class="background-pattern"></div>
    <div class="animated-bg"></div>

    <div class="result-container" v-if="result">
      <!-- Result Header -->
      <div class="result-header">
        <div class="result-icon">{{ result.icon }}</div>
        <h1 class="result-title">{{ result.titleAr }}</h1>
        <p class="result-subtitle">{{ result.title }}</p>
      </div>

      <!-- Result Description -->
      <div class="result-card">
        <p class="description">{{ result.descriptionAr }}</p>
        <p class="description-en">{{ result.description }}</p>
      </div>

      <!-- Skills Section -->
      <div class="result-card">
        <h2 class="section-title">المهارات المطلوبة</h2>
        <div class="skills-grid">
          <div v-for="(skill, index) in result.skillsAr" :key="index" class="skill-item">
            <div class="skill-dot" :style="{ backgroundColor: result.color }"></div>
            <span class="skill-text">{{ skill }}</span>
          </div>
        </div>
      </div>

      <!-- English Skills -->
      <div class="result-card">
        <h2 class="section-title">Required Skills (English)</h2>
        <div class="skills-list">
          <div v-for="(skill, index) in result.skills" :key="index" class="skill-item-en">
            • {{ skill }}
          </div>
        </div>
      </div>

      <!-- CTA Buttons -->
      <div class="cta-buttons">
        <q-btn
          label="إعادة الاختبار"
          to="/quiz"
          @click="resetQuiz"
          color="primary"
          class="cta-btn"
          icon-right="arrow_forward"
        />

        <q-btn
          label="الصفحة الرئيسية"
          to="/"
          flat
          class="cta-btn secondary"
          icon="home"
        />
      </div>

      <!-- Footer Note -->
      <p class="footer-note">
        هذه النتيجة تعكس ميولك بناءً على إجاباتك. استخدمها كدليل لاختيار مسارك التقني.
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
defineOptions({ name: 'ResultPage' })

import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { TECH_RESULTS } from 'src/data/results'
import { useQuizStore } from 'src/stores/quizStore'
import type { TechField } from 'src/types/quiz'

const route = useRoute()
const quizStore = useQuizStore()

const field = computed(() => route.params.field as TechField)
const result = computed(() => TECH_RESULTS[field.value])

const resetQuiz = () => {
  quizStore.resetQuiz()
}
</script>

<style scoped lang="scss">
.result-page {
  position: relative;
  min-height: 100vh;
  background: #0a0e27;
  color: #f0f4ff;
  overflow: hidden;
  padding: 2rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.background-pattern {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(0, 217, 255, 0.05) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 217, 255, 0.05) 1px, transparent 1px);
  background-size: 50px 50px;
  pointer-events: none;
}

.animated-bg {
  position: absolute;
  inset: 0;
  pointer-events: none;

  &::before {
    content: '';
    position: absolute;
    top: 20%;
    right: 20%;
    width: 300px;
    height: 300px;
    background: rgba(0, 217, 255, 0.1);
    border-radius: 50%;
    filter: blur(80px);
    animation: pulse 4s ease-in-out infinite;
  }

  &::after {
    content: '';
    position: absolute;
    bottom: 20%;
    left: 20%;
    width: 400px;
    height: 400px;
    background: rgba(167, 139, 250, 0.1);
    border-radius: 50%;
    filter: blur(80px);
    animation: pulse 4s ease-in-out infinite 1s;
  }
}

@keyframes pulse {
  0%,
  100% {
    opacity: 0.5;
    transform: scale(1);
  }
  50% {
    opacity: 1;
    transform: scale(1.1);
  }
}

.result-container {
  position: relative;
  z-index: 10;
  max-width: 900px;
  width: 100%;
  animation: fadeIn 0.8s ease-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.result-header {
  text-align: center;
  margin-bottom: 3rem;
}

.result-icon {
  font-size: 5rem;
  margin-bottom: 1rem;
  display: block;
}

.result-title {
  font-size: 3rem;
  font-weight: 700;
  background: linear-gradient(135deg, #00d9ff 0%, #a78bfa 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin: 0 0 0.5rem 0;
  letter-spacing: -0.02em;
}

.result-subtitle {
  font-size: 1.25rem;
  color: #9ca3af;
  margin: 0;
}

.result-card {
  padding: 2rem;
  border-radius: 0.75rem;
  border: 1px solid rgba(0, 217, 255, 0.2);
  background: linear-gradient(135deg, rgba(26, 31, 58, 0.8) 0%, rgba(42, 36, 74, 0.6) 100%);
  backdrop-filter: blur(10px);
  margin-bottom: 2rem;
}

.description {
  font-size: 1.1rem;
  line-height: 1.8;
  color: #d1d5db;
  margin: 0 0 1rem 0;
}

.description-en {
  font-size: 1rem;
  line-height: 1.6;
  color: #9ca3af;
  font-style: italic;
  margin: 0;
}

.section-title {
  font-size: 1.5rem;
  font-weight: 700;
  margin: 0 0 1.5rem 0;
  color: #f0f4ff;
}

.skills-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
}

.skill-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem;
  border-radius: 0.5rem;
  background: rgba(0, 0, 0, 0.2);
  border: 1px solid rgba(0, 217, 255, 0.1);
}

.skill-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;
}

.skill-text {
  font-weight: 600;
  color: #f0f4ff;
}

.skills-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 0.5rem;
}

.skill-item-en {
  font-size: 0.95rem;
  color: #9ca3af;
  padding: 0.5rem 0;
}

.cta-buttons {
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin: 2rem 0;
  flex-wrap: wrap;
}

.cta-btn {
  padding: 0.75rem 1.5rem !important;
  border-radius: 0.75rem !important;
  font-weight: 600 !important;
  transition: all 0.3s ease !important;

  &:not(.secondary) {
    background: linear-gradient(135deg, rgba(0, 217, 255, 0.1) 0%, rgba(167, 139, 250, 0.1) 100%) !important;
    border: 1px solid rgba(0, 217, 255, 0.3) !important;
    color: #f0f4ff !important;

    &:hover {
      background: linear-gradient(135deg, rgba(0, 217, 255, 0.2) 0%, rgba(167, 139, 250, 0.2) 100%) !important;
      border-color: rgba(0, 217, 255, 0.6) !important;
      box-shadow: 0 0 20px rgba(0, 217, 255, 0.3) !important;
      transform: translateY(-2px) !important;
    }
  }

  &.secondary {
    color: #9ca3af !important;
    border: 1px solid rgba(0, 217, 255, 0.2) !important;

    &:hover {
      color: #f0f4ff !important;
      border-color: rgba(0, 217, 255, 0.4) !important;
    }
  }
}

.footer-note {
  text-align: center;
  font-size: 0.875rem;
  color: #9ca3af;
  margin: 2rem 0 0 0;
}

@media (max-width: 768px) {
  .result-title {
    font-size: 2rem;
  }

  .result-icon {
    font-size: 3rem;
  }

  .skills-grid {
    grid-template-columns: 1fr;
  }

  .cta-buttons {
    flex-direction: column;
  }

  .cta-btn {
    width: 100%;
  }
}
</style>
