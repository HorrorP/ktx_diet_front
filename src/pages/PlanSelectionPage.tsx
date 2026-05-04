import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BottomNav, Icon, TopBackButton, cn } from '../components/ui'
import { useAppStore } from '../store/appStore'
import { adjustCaloriesByPlan } from '../utils/calories'

type PlanKind = 'loss' | 'maintain' | 'muscle'

const PLAN_ITEMS: Array<{ id: PlanKind; title: string; emoji: string }> = [
  { id: 'loss', title: 'Похудение', emoji: '/public/downline.svg' },
  { id: 'maintain', title: 'Статический вес', emoji: '/public/static.svg' },
  { id: 'muscle', title: 'Набор мышц', emoji: '/public/up.svg' },
]

function formatKcal(n: number) {
  return new Intl.NumberFormat('ru-RU').format(n)
}

export function PlanSelectionPage() {
  const navigate = useNavigate()
  const dailyNorm = useAppStore((s) => s.dailyNorm)
  const setMealPlan = useAppStore((s) => s.setMealPlan)
  const setPlanKind = useAppStore((s) => s.setPlanKind)

  const [plan, setPlan] = useState<PlanKind>('maintain')

  const targetCalories = useMemo(() => {
    const baseCalories = dailyNorm?.calories ?? 2350;
    return adjustCaloriesByPlan(baseCalories, plan);
  }, [dailyNorm?.calories, plan])
  
  const macros = useMemo(() => {
    // Match screenshot numbers 1:1 for 2350 kcal.
    if (targetCalories === 2350) return { proteinG: 176, fatG: 78, carbsG: 235 }
    const proteinG = Math.round((targetCalories * 0.3) / 4)
    const fatG = Math.round((targetCalories * 0.3) / 9)
    const carbsG = Math.round((targetCalories * 0.4) / 4)
    return { proteinG, fatG, carbsG }
  }, [targetCalories])

  function onGetPlan() {
    setPlanKind(plan)
    // Demo meal plan (will be improved later)
    setMealPlan([
      {
        id: '1',
        title: 'Завтрак',
        calories: 320,
        description: 'Овсянка с ягодами и миндалем',
        time: '8:00',
        macros: { proteinG: 12, fatG: 45, carbsG: 8 },
        ingredients: ['Молоко', 'Овсянка', 'Ягоды (смесь)', 'Миндаль', 'Мед'],
        steps: ['Свари овсянку на молоке', 'Добавь ягоды и мед', 'Посыпь миндалём'],
      },
      {
        id: '2',
        title: 'Перекус',
        calories: 265,
        description: 'Яблоко, арахисовая паста',
        time: '11:00',
        macros: { proteinG: 3, fatG: 12, carbsG: 32 },
      },
      {
        id: '3',
        title: 'Обед',
        calories: 550,
        description: 'Салат с курицей, киноа',
        time: '13:30',
        macros: { proteinG: 35, fatG: 18, carbsG: 42 },
      },
      {
        id: '4',
        title: 'Перекус',
        calories: 380,
        description: 'Греческий йогурт, мёд',
        time: '16:00',
        macros: { proteinG: 15, fatG: 10, carbsG: 58 },
      },
    ])
      navigate('/allergens')
  }

  const selectedTitle = PLAN_ITEMS.find((x) => x.id === plan)?.title ?? 'Статический вес'

  return (
    <div className="min-h-dvh bg-[#f5f7f6] text-[var(--tg-theme-text-color)]">
      <div className="mx-auto w-full max-w-[410px] px-4 pb-28 pt-8">
        <div className="mb-2 flex justify-end">
          <TopBackButton />
        </div>
        <h1 className="text-[30px] font-medium leading-8 text-neutral-950">Выбери свой план</h1>
        <p className="mt-3 text-xs text-neutral-500">Это влияет на расчет твоей дневной нормы</p>

        <section className="mt-4">
          <div className="grid grid-cols-3 gap-3">
            {PLAN_ITEMS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setPlan(p.id)}
                className={cn(
                  'rounded-xl border p-3 text-center transition',
                  plan === p.id ? 'border-teal-600 bg-teal-50' : 'border-gray-100 bg-white',
                )}
              >
                <div
                  className={cn(
                    'mx-auto grid h-11 w-11 place-items-center rounded-full',
                    p.id === 'loss' ? 'bg-blue-100 text-blue-700' : p.id === 'maintain' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700',
                  )}
                >
                  <img src={p.emoji} alt={p.title} className="h-5 w-5" />
                </div>
                <div className="mt-2 text-[10px] font-bold text-black">{p.title}</div>
              </button>
            ))}
          </div>

          <div className="mx-auto mt-4 flex w-full max-w-[260px] items-center justify-center gap-2 rounded-[40px] bg-green-50 px-3 py-2">
            <span className="grid h-5 w-5 place-items-center rounded-full border border-teal-600 text-[10px] text-teal-600">i</span>
            <div className="text-xs text-neutral-500">
              Выбранный тип: <span className="font-bold text-teal-600">{selectedTitle}</span>
            </div>
          </div>
        </section>

        <section className="mt-6 rounded-3xl bg-gradient-to-b from-teal-600 to-teal-700 px-4 py-5 text-white shadow-[0_10px_20px_rgba(0,0,0,0.12)]">
          <div className="flex items-center justify-center gap-2 text-sm opacity-90">
            <Icon name="bolt" className="h-4 w-4" />
            Дневная норма
          </div>
          <div className="mt-2 text-center text-6xl font-bold leading-[60px]">{formatKcal(targetCalories)}</div>
          <div className="mt-2 text-center text-lg opacity-90">ккал/день</div>
        </section>

        <section className="mt-5 rounded-2xl bg-gray-50 p-4">
          <div className="mb-4 flex items-center gap-2 text-sm font-medium text-gray-700">
            <Icon name="calculator" className="h-4 w-4 text-teal-600" />
            Распределение макронутриентов
          </div>
          <div className="space-y-4">
            <MacroRow label="Белки" pct={30} grams={macros.proteinG} color="from-teal-600 to-teal-700" dot="bg-teal-600" />
            <MacroRow label="Жиры" pct={30} grams={macros.fatG} color="from-yellow-500 to-yellow-600" dot="bg-yellow-500" />
            <MacroRow label="Углеводы" pct={40} grams={macros.carbsG} color="from-blue-500 to-blue-600" dot="bg-blue-500" />
          </div>
        </section>

        <button
          type="button"
          onClick={onGetPlan}
          className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-teal-600 to-teal-700 px-4 py-3 text-lg font-medium text-white shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1)]"
        >
          Получить план питания <Icon name="arrow-right" className="h-5 w-5" />
        </button>
      </div>
      <BottomNav />
    </div>
  )
}

function MacroRow({
  label,
  pct,
  grams,
  color,
  dot,
}: {
  label: string
  pct: number
  grams: number
  color: string
  dot: string
}) {
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between text-sm">
        <div className="flex items-center gap-2 text-neutral-950">
          <span className={cn('h-3 w-3 rounded-full', dot)} />
          {label}
        </div>
        <div className="font-medium text-neutral-950">
          {pct}% • {grams}г
        </div>
      </div>
      <div className="h-2.5 overflow-hidden rounded-full bg-gray-200">
        <div className={cn('h-full rounded-full bg-gradient-to-r', color)} style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}

