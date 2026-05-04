export type Sex = 'male' | 'female'

export type UserData = {
  age: number
  weightKg: number
  heightCm: number
  sex: Sex
  activity: number
}

export type MacroNorm = {
  proteinG: number
  fatG: number
  carbsG: number
}

export type DailyNorm = {
  calories: number
  macros: MacroNorm
}

export type Meal = {
  id: string
  title: string
  calories?: number
  description?: string
  time?: string
  macros?: { proteinG: number; fatG: number; carbsG: number }
  ingredients?: string[]
  steps?: string[]
}

