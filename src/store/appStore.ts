import { create } from 'zustand'
import type { DailyNorm, Meal, Sex, UserData } from '../types/app'

type AppState = {
  userData: Partial<UserData>
  dailyNorm: DailyNorm | null
  selectedAllergens: string[]
  mealPlan: Meal[]
  planKind: 'loss' | 'maintain' | 'muscle' | null

  setUserData: (data: Partial<UserData>) => void
  setDailyNorm: (norm: DailyNorm) => void
  setSelectedAllergens: (items: string[]) => void
  setMealPlan: (items: Meal[]) => void
  setPlanKind: (kind: AppState['planKind']) => void

  reset: () => void
}

export const useAppStore = create<AppState>((set) => ({
  userData: { age: 25, weightKg: 70, heightCm: 175, sex: 'male' satisfies Sex ,activity: 1.2},
  dailyNorm: null,
  selectedAllergens: [],
  mealPlan: [],
  planKind: 'loss',

  setUserData: (data) =>
    set((s) => ({
      userData: { ...s.userData, ...data },
    })),
  setDailyNorm: (norm) => set({ dailyNorm: norm }),
  setSelectedAllergens: (items) => set({ selectedAllergens: items }),
  setMealPlan: (items) => set({ mealPlan: items }),
  setPlanKind: (kind) => set({ planKind: kind }),

  reset: () =>
    set({
      userData: {},
      dailyNorm: null,
      selectedAllergens: [],
      mealPlan: [],
      planKind: null,
    }),
}))

