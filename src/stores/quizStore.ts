import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import type { QuizScore, TechField } from 'src/types/quiz'

export const useQuizStore = defineStore('quiz', () => {
  const currentQuestionIndex = ref(0)
  const answers = ref<Array<{ optionId: string; field: TechField }>>([])
  const selectedOption = ref<string | null>(null)
  const resultField = ref<TechField | null>(null)

  const scores = computed(() => {
    const scoreMap: QuizScore = {
      frontend: 0,
      backend: 0,
      uiux: 0,
      data: 0,
      mobile: 0,
    }

    answers.value.forEach((answer) => {
      scoreMap[answer.field]++
    })

    return scoreMap
  })

  const progress = computed(() => {
    return ((currentQuestionIndex.value + 1) / 10) * 100
  })

  const selectOption = (optionId: string) => {
    selectedOption.value = optionId
  }

  const submitAnswer = (field: TechField) => {
    if (selectedOption.value) {
      answers.value.push({
        optionId: selectedOption.value,
        field,
      })
      selectedOption.value = null
    }
  }

  const nextQuestion = () => {
    if (currentQuestionIndex.value < 9) {
      currentQuestionIndex.value++
    }
  }

  const previousQuestion = () => {
    if (currentQuestionIndex.value > 0) {
      currentQuestionIndex.value--
      answers.value.pop()
    }
  }

  const calculateResult = (): TechField => {
    let maxScore = 0
    let result: TechField = 'frontend'

    const fields: TechField[] = ['frontend', 'backend', 'uiux', 'data', 'mobile']

    fields.forEach((field) => {
      if (scores.value[field] > maxScore) {
        maxScore = scores.value[field]
        result = field
      }
    })

    resultField.value = result
    return result
  }

  const resetQuiz = () => {
    currentQuestionIndex.value = 0
    answers.value = []
    selectedOption.value = null
    resultField.value = null
  }

  return {
    currentQuestionIndex,
    answers,
    selectedOption,
    resultField,
    scores,
    progress,
    selectOption,
    submitAnswer,
    nextQuestion,
    previousQuestion,
    calculateResult,
    resetQuiz,
  }
})
