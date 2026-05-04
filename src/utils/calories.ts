import type { Sex } from '../types/app'

export function calculateBmrMifflinStJeor(opts: {
  weightKg: number
  heightCm: number
  age: number
  sex: Sex
  activity: number
}) {
  const { weightKg, heightCm, age, sex, activity } = opts
  const base = 10 * weightKg + 6.25 * heightCm - 5 * age
  const bmr = sex === 'male' ? base + 5 : base - 161
  const tdee = bmr * activity
  return Math.round(tdee)

}
export type PlanKind = 'loss' | 'maintain' | 'muscle' | null;

export function adjustCaloriesByPlan(baseCalories: number, plan:PlanKind ):number {
  switch (plan) {
    case 'loss':
      return Math.round(baseCalories * 0.9);
    case 'muscle':
      return Math.round(baseCalories * 1.05);
    default:
      return baseCalories;
  }
}

export function roundCalories(n: number) {
  return Math.round(n)
}

