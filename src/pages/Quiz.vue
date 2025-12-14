<template>
  <div class="quiz-page">
    <div class="background-pattern"></div>
    <div class="animated-bg"></div>

    <div class="quiz-container">
      <!-- Header -->
      <div class="quiz-header">
        <router-link to="/" class="back-btn">
          <q-icon name="arrow_back" />
          العودة
        </router-link>
        <div class="question-counter">السؤال {{ currentQuestion + 1 }} من 10</div>
      </div>

      <!-- Progress Bar -->
      <div class="progress-bar-wrapper">
        <div class="progress-bar" :style="{ width: progress + '%' }"></div>
      </div>

      <!-- Question Card -->
      <div class="question-card" v-if="currentQuestionData">
        <h2 class="question-text">{{ currentQuestionData?.text }}</h2>

        <!-- Options -->
        <div class="options-grid">
          <button
            v-for="option in currentQuestionData?.options || []"
            :key="option.id"
            class="option-btn"
            :class="{ selected: selectedOption === option.id }"
            @click="selectOption(option.id)"
          >
            <span class="option-text">{{ option.text }}</span>
          </button>
        </div>
      </div>

      <!-- Navigation -->
      <div class="navigation">
        <q-btn
          label="السابق"
          @click="previousQuestion"
          :disable="currentQuestion === 0"
          flat
          class="nav-btn"
          icon="arrow_back"
        />

        <div class="counter">{{ currentQuestion + 1 }} / 10</div>

        <q-btn
          :label="currentQuestion === 9 ? 'عرض النتيجة' : 'التالي'"
          @click="nextQuestion"
          :disable="!selectedOption"
          class="nav-btn primary"
          icon-right="arrow_forward"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineOptions({ name: 'QuizPage' })

import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { QUIZ_QUESTIONS } from 'src/data/questions'
import { useQuizStore } from 'src/stores/quizStore'

const router = useRouter()
const quizStore = useQuizStore()

const currentQuestion = computed(() => quizStore.currentQuestionIndex)
const selectedOption = computed(() => quizStore.selectedOption)
const progress = computed(() => quizStore.progress)

const currentQuestionData = computed(() => QUIZ_QUESTIONS[currentQuestion.value])

const selectOption = (optionId: string) => {
  quizStore.selectOption(optionId)
}

const nextQuestion = async () => {
  const question = currentQuestionData.value
  const selected = selectedOption.value

  if (!question || !selected) return

  const option = question.options.find((opt) => opt.id === selected)
  if (!option) return

  quizStore.submitAnswer(option.field)

  if (currentQuestion.value === 9) {
    const result = quizStore.calculateResult()
    await router.push(`/result/${result}`)
    return
  }

  quizStore.nextQuestion()
}

const previousQuestion = () => {
  if (currentQuestion.value > 0) {
    quizStore.previousQuestion()
  }
}
</script>

<style scoped lang="scss">
.quiz-page {
  position: relative;
  min-height: 100vh;
  background: #0a0e27;
  color: #f0f4ff;
  overflow: hidden;
  padding: 2rem;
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

.quiz-container {
  position: relative;
  z-index: 10;
  max-width: 800px;
  margin: 0 auto;
}

.quiz-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid rgba(0, 217, 255, 0.1);
}

.back-btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #9ca3af;
  text-decoration: none;
  transition: color 0.3s ease;

  &:hover {
    color: #f0f4ff;
  }
}

.question-counter {
  font-size: 0.875rem;
  color: #9ca3af;
}

.progress-bar-wrapper {
  height: 4px;
  background: rgba(0, 217, 255, 0.1);
  border-radius: 2px;
  margin-bottom: 2rem;
  overflow: hidden;
}

.progress-bar {
  height: 100%;
  background: linear-gradient(90deg, #00d9ff 0%, #a78bfa 100%);
  box-shadow: 0 0 20px rgba(0, 217, 255, 0.5);
  transition: width 0.5s ease;
}

.question-card {
  padding: 2rem;
  border-radius: 0.75rem;
  border: 1px solid rgba(0, 217, 255, 0.2);
  background: linear-gradient(135deg, rgba(26, 31, 58, 0.8) 0%, rgba(42, 36, 74, 0.6) 100%);
  backdrop-filter: blur(10px);
  margin-bottom: 2rem;
  animation: slideInRight 0.5s ease-out;
}

@keyframes slideInRight {
  from {
    opacity: 0;
    transform: translateX(30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.question-text {
  font-size: 1.75rem;
  font-weight: 700;
  margin: 0 0 2rem 0;
  color: #f0f4ff;
}

.options-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}

.option-btn {
  padding: 1rem;
  border-radius: 0.75rem;
  border: 2px solid rgba(0, 217, 255, 0.2);
  background: rgba(26, 31, 58, 0.5);
  color: #f0f4ff;
  cursor: pointer;
  transition: all 0.3s ease;
  text-align: right;
  font-size: 1rem;
  font-weight: 500;

  &:hover {
    border-color: rgba(0, 217, 255, 0.5);
    background: rgba(26, 31, 58, 0.7);
    box-shadow: 0 0 15px rgba(0, 217, 255, 0.2);
  }

  &.selected {
    background: rgba(0, 217, 255, 0.15);
    border-color: rgba(0, 217, 255, 0.8);
    box-shadow: 0 0 20px rgba(0, 217, 255, 0.3);
  }
}

.option-text {
  display: block;
}

.navigation {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
}

.nav-btn {
  padding: 0.75rem 1.5rem;
  border-radius: 0.75rem;
  font-weight: 600;
  transition: all 0.3s ease;

  &:not(.primary) {
    color: #9ca3af;
    border: 1px solid rgba(0, 217, 255, 0.2);

    &:hover:not(:disabled) {
      color: #f0f4ff;
      border-color: rgba(0, 217, 255, 0.4);
    }
  }

  &.primary {
    background: linear-gradient(135deg, rgba(0, 217, 255, 0.1) 0%, rgba(167, 139, 250, 0.1) 100%);
    border: 1px solid rgba(0, 217, 255, 0.3);
    color: #f0f4ff;

    &:hover:not(:disabled) {
      background: linear-gradient(135deg, rgba(0, 217, 255, 0.2) 0%, rgba(167, 139, 250, 0.2) 100%);
      border-color: rgba(0, 217, 255, 0.6);
      box-shadow: 0 0 20px rgba(0, 217, 255, 0.3);
      transform: translateY(-2px);
    }

    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  }
}

.counter {
  font-size: 0.875rem;
  color: #9ca3af;
}

@media (max-width: 768px) {
  .quiz-page {
    padding: 1rem;
  }

  .question-text {
    font-size: 1.25rem;
  }

  .navigation {
    flex-wrap: wrap;
  }
}
</style>
