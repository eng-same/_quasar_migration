export type TechField = 'frontend' | 'backend' | 'uiux' | 'data' | 'mobile'

export interface QuizOption {
  id: string
  text: string
  field: TechField
}

export interface QuizQuestion {
  id: number
  text: string
  options: QuizOption[]
}

export interface TechResult {
  field: TechField
  title: string
  titleAr: string
  description: string
  descriptionAr: string
  skills: string[]
  skillsAr: string[]
  icon: string
  color: string
}

export interface QuizScore {
  frontend: number
  backend: number
  uiux: number
  data: number
  mobile: number
}
