import { useMemo } from 'react'
import { useParams } from 'react-router-dom'
import { useAppStore } from '../store/appStore'
import { BottomNav, Icon, TopBackButton, cn } from '../components/ui'

export function MealDetailPage() {
  const { id } = useParams()
  const mealPlan = useAppStore((s) => s.mealPlan)
  const meal = useMemo(() => mealPlan.find((m) => m.id === id), [mealPlan, id])
  const calories = meal?.calories ?? 320
  const protein = meal?.macros?.proteinG ?? 12
  const fat = meal?.macros?.fatG ?? 45
  const carbs = meal?.macros?.carbsG ?? 8
  const ingredients = meal?.ingredients ?? ['Молоко', 'Овсянка', 'Ягоды (смесь)', 'Миндаль', 'Мед']
  const steps = meal?.steps ?? ['Свари овсянку на молоке', 'Добавь ягоды и мед', 'Посыпь миндалём']

  return (
    <div className="min-h-dvh bg-[#f5f7f6] text-[var(--tg-theme-text-color)]">
      <div className="mx-auto w-full max-w-[410px] px-4 pb-28 pt-8">
        <div className="mb-2 flex justify-end">
          <TopBackButton />
        </div>
        <h1 className="text-3xl font-medium leading-7 text-neutral-950">{meal?.title ?? 'Завтрак'}</h1>
        <p className="mx-auto mt-5 max-w-[300px] text-center text-lg font-bold leading-5 text-black">
          {meal?.description ?? 'Овсянка с ягодами и миндалем'}
        </p>

        <section className="mt-4 flex items-center justify-between">
          <div className="grid grid-cols-3 divide-x divide-gray-100 overflow-hidden rounded-2xl bg-white px-3 py-2 shadow-[0_4px_10px_rgba(0,0,0,0.05)]">
            <MacroMini label="Б" value={protein} />
            <MacroMini label="Ж" value={fat} />
            <MacroMini label="У" value={carbs} />
          </div>
          <div className="rounded-3xl bg-gradient-to-b from-teal-600 to-teal-700 px-5 py-2.5 text-white shadow-[0_8px_14px_rgba(13,148,136,0.3)]">
            <span className="text-2xl font-bold">{calories}</span> ккал
          </div>
        </section>

        <section className="mt-7">
          <h2 className="text-lg font-bold text-black">Ингредиенты</h2>
          <ul className="mt-4 space-y-1.5 text-sm font-medium text-black">
            {ingredients.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </section>

        <section className="mt-8">
          <h2 className="text-lg font-bold text-black">Приготовление</h2>
          <div className="mt-4 space-y-4">
            {steps.map((s, i) => (
              <div key={s} className="flex items-start gap-3">
                <div className="grid h-7 w-7 place-items-center rounded-full bg-green-100 text-sm font-medium text-teal-800">
                  {i + 1}
                </div>
                <div className="pt-0.5 text-sm font-medium text-black">{s}</div>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => {}}
            className={cn(
              'grid h-16 w-16 place-items-center rounded-full border border-teal-600/25 bg-teal-600/10 text-teal-700',
              'shadow-sm active:bg-teal-600/15',
            )}
            aria-label="Обновить блюдо"
          >
            <Icon name="refresh" className="h-7 w-7" />
          </button>
        </div>
      </div>
      <BottomNav />
    </div>
  )
}

function MacroMini({ label, value }: { label: string; value: number }) {
  return (
    <div className="min-w-[60px] px-2 text-center text-sm font-bold text-black">
      <div>{label}</div>
      <div>{value}г</div>
    </div>
  )
}

