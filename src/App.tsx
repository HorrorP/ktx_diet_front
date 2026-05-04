import type { ReactNode } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { useAppStore } from './store/appStore'

import { CalculatorPage } from './pages/CalculatorPage'
import { PlanSelectionPage } from './pages/PlanSelectionPage'
import { AllergensPage } from './pages/AllergensPage'
import { PremiumPage } from './pages/PremiumPage'
import { MealPlanPage } from './pages/MealPlanPage'
import { MealDetailPage } from './pages/MealDetailPage'
import { ProfilePage } from './pages/ProfilePage'

function hasUserData(userData: ReturnType<typeof useAppStore.getState>['userData']) {
  return Boolean(userData.age && userData.weightKg && userData.heightCm && userData.sex)
}

function Protected({ children }: { children: ReactNode }) {
  const userData = useAppStore((s) => s.userData)
  if (!hasUserData(userData)) return <Navigate to="/" replace />
  return <>{children}</>
}

export function App() {
  return (
    <Routes>
      <Route path="/" element={<CalculatorPage />} />
      <Route
        path="/plan"
        element={
          <Protected>
            <PlanSelectionPage />
          </Protected>
        }
      />
      <Route
        path="/allergens"
        element={
          <Protected>
            <AllergensPage />
          </Protected>
        }
      />
      <Route path="/premium" element={<PremiumPage />} />
      <Route
        path="/meals"
        element={
          <Protected>
            <MealPlanPage />
          </Protected>
        }
      />
      <Route
        path="/meal/:id"
        element={
          <Protected>
            <MealDetailPage />
          </Protected>
        }
      />
      <Route
        path="/profile"
        element={
          <Protected>
            <ProfilePage />
          </Protected>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

