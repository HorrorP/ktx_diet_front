import { Link } from 'react-router-dom'
import { useMemo} from 'react'
import { useAppStore } from '../store/appStore'
import { BottomNav, Icon, TopBackButton, cn } from '../components/ui'
import type { Meal } from '../types/app'
import { adjustCaloriesByPlan } from '../utils/calories'

const PLACEHOLDER_MEALS: Meal[] = [
  {
    id: 'placeholder-breakfast',
    title: 'Завтрак',
    time: '8:00',
    description: 'Овсянка, ягоды, миндаль',
    calories: 320,
    macros: { proteinG: 12, carbsG: 45, fatG: 8 },
  },
  {
    id: 'placeholder-snack-1',
    title: 'Перекус',
    time: '11:00',
    description: 'Яблоко, арахисовая паста',
    calories: 95,
    macros: { proteinG: 3, carbsG: 18, fatG: 4 },
  },
  {
    id: 'placeholder-lunch',
    title: 'Обед',
    time: '13:30',
    description: 'Салат с курицей, киноа',
    calories: 550,
    macros: { proteinG: 35, carbsG: 42, fatG: 18 },
  },
  {
    id: 'placeholder-snack-2',
    title: 'Перекус',
    time: '16:00',
    description: 'Греческий йогурт, мед',
    calories: 120,
    macros: { proteinG: 15, carbsG: 12, fatG: 3 },
  },
]

export function MealPlanPage() {
  const mealPlan = useAppStore((s) => s.mealPlan)
  const dailyNorm = useAppStore((s) => s.dailyNorm)
  const planKind = useAppStore((s) => s.planKind)



  const displayMeals = mealPlan.length ? mealPlan : PLACEHOLDER_MEALS
  const isPlaceholderMode = mealPlan.length === 0
  

  const goal = useMemo(() => {
    const base = dailyNorm?.calories ?? 2350
    return adjustCaloriesByPlan(base, planKind || 'maintain')
  }, [dailyNorm, planKind]) 

  const eaten = displayMeals.reduce((sum, m) => sum + (m.calories ?? 0), 0)
  const left = Math.max(goal - eaten, 0)
  const pct = Math.min((eaten / goal) * 100, 100)

  return (
    <div className="min-h-dvh bg-[#f5f7f6] text-[var(--tg-theme-text-color)]">
      <div className="mx-auto w-full max-w-[410px] px-4 pb-28 pt-8">
        <div className="mb-2 flex justify-end">
          <TopBackButton />
        </div>
        <h1 className="text-3xl font-medium leading-8 text-black">План питания</h1>

        <section className="mt-4 rounded-3xl bg-gradient-to-b from-teal-600 to-teal-700 p-5 text-white shadow-lg">
          <div className="flex items-center justify-between text-sm">
            <div className="opacity-90">Дневная цель</div>
            <div className="opacity-90">
              <span className="text-2xl font-bold">{eaten}</span> / {goal} ккал
            </div>
          </div>
          <div className="mt-4 h-3 overflow-hidden rounded-full bg-white/20 backdrop-blur-sm">
            <div className="h-full rounded-full bg-white" style={{ width: `${pct}%` }} />
          </div>
          <div className="mt-2 text-xs opacity-80">Осталось {left} ккал</div>
        </section>

        <div className="mt-4 flex items-center justify-between px-1">
          <div className="inline-flex items-center gap-2 text-xs text-gray-400">
            <span aria-hidden>⏱</span> Обновляется в 8:00
          </div>
          <button type="button" className="inline-flex items-center gap-2 text-xs font-medium text-teal-600" onClick={() => {}}>
            <Icon name="refresh" className="h-4 w-4" />
            Обновить всё
          </button>
        </div>

        <div className="mt-3 space-y-3">
          {displayMeals.map((m, idx) => (
            isPlaceholderMode ? (
              <article key={m.id} className="rounded-2xl border border-gray-100 bg-gray-50 p-3">
                <div className="flex items-center gap-3">
                  <div className="grid h-14 w-14 place-items-center rounded-2xl bg-white shadow-[0_1px_3px_rgba(0,0,0,0.1)]">
                    <span className="text-2xl leading-none">
                      {idx === 0 ? '🍳' : idx === 1 ? '🍎' : idx === 2 ? '🥗' : '🥜'}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="inline-flex items-center gap-2">
                          <div className="text-base font-medium text-gray-900">{m.title}</div>
                          {m.time ? <div className="text-sm text-gray-500">{m.time}</div> : null}
                        </div>
                        <div className="mt-1 truncate text-xs text-gray-500">{m.description ?? '—'}</div>
                      </div>
                      <Icon name="refresh" className="mt-1 h-4 w-4 shrink-0 text-teal-600" />
                    </div>
                    <div className="mt-2 flex items-center gap-3 text-xs">
                      {typeof m.calories === 'number' ? (
                        <span className="font-medium text-teal-600">{m.calories} ккал</span>
                      ) : null}
                      {m.macros ? (
                        <span className={cn('truncate text-gray-400')}>
                          Б:{m.macros.proteinG}г • У:{m.macros.carbsG}г • Ж:{m.macros.fatG}г
                        </span>
                      ) : null}
                    </div>
                  </div>
                </div>
              </article>
            ) : (
              <Link key={m.id} to={`/meal/${m.id}`}>
                <article className="rounded-2xl border border-gray-100 bg-gray-50 p-3">
                  <div className="flex items-center gap-3">
                    <div className="grid h-14 w-14 place-items-center rounded-2xl bg-white shadow-[0_1px_3px_rgba(0,0,0,0.1)]">
                      <span className="text-2xl leading-none">
                        {idx === 0 ? '🍳' : idx === 1 ? '🍎' : idx === 2 ? '🥗' : '🥜'}
                      </span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="inline-flex items-center gap-2">
                            <div className="text-base font-medium text-gray-900">{m.title}</div>
                            {m.time ? <div className="text-sm text-gray-500">{m.time}</div> : null}
                          </div>
                          <div className="mt-1 truncate text-xs text-gray-500">{m.description ?? '—'}</div>
                        </div>
                        <Icon name="refresh" className="mt-1 h-4 w-4 shrink-0 text-teal-600" />
                      </div>
                      <div className="mt-2 flex items-center gap-3 text-xs">
                        {typeof m.calories === 'number' ? (
                          <span className="font-medium text-teal-600">{m.calories} ккал</span>
                        ) : null}
                        {m.macros ? (
                          <span className={cn('truncate text-gray-400')}>
                            Б:{m.macros.proteinG}г • У:{m.macros.carbsG}г • Ж:{m.macros.fatG}г
                          </span>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </article>
              </Link>
            )
          ))}
        </div>

        <div className="mt-4 rounded-2xl bg-gray-50 p-3">
          <div className="flex items-start gap-2">
            <span className="mt-0.5 text-sm">💡</span>
            <p className="text-[10px] leading-3 text-gray-500">
              Нажмите на обновление, чтобы заменить блюдо на другое с похожей калорийностью
            </p>
          </div>
        </div>
      </div>
      <BottomNav />
    </div>
  )
}

