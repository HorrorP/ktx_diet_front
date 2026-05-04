import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BottomNav, Icon, TopBackButton, cn } from '../components/ui'
import { useAppStore } from '../store/appStore'

type AllergenItem = { id: string; title: string; emoji: string }

const ITEMS: AllergenItem[] = [
  { id: 'peanut', title: 'Арахис', emoji: '🥜' },
  { id: 'flour', title: 'Мучное', emoji: '🥖' },
  { id: 'milk', title: 'Молоко', emoji: '🥛' },
  { id: 'soy', title: 'Соя', emoji: '🫛' },
  { id: 'fish', title: 'Рыба', emoji: '🐟' },
  { id: 'egg', title: 'Яйца', emoji: '🥚' },
  { id: 'nuts', title: 'Орехи', emoji: '🌰' },
  { id: 'seafood', title: 'Морепродукты', emoji: '🦐' },
  { id: 'sesame', title: 'Кунжут', emoji: '🌾' },
]

export function AllergensPage() {
  const navigate = useNavigate()
  const selected = useAppStore((s) => s.selectedAllergens)
  const setSelected = useAppStore((s) => s.setSelectedAllergens)

  const [other, setOther] = useState('')

  const selectedSet = useMemo(() => new Set(selected), [selected])

  function toggle(id: string) {
    const next = new Set(selectedSet)
    if (next.has(id)) next.delete(id)
    else next.add(id)
    setSelected(Array.from(next))
  }

  function onContinue() {
    const custom = other.trim()
    if (custom) {
      const next = new Set(selectedSet)
      next.add(`other:${custom}`)
      setSelected(Array.from(next))
    }
    navigate('/premium')
  }

  return (
    <div className="min-h-dvh bg-[#f5f7f6] text-[var(--tg-theme-text-color)]">
      <div className="mx-auto w-full max-w-[410px] px-4 pb-28 pt-8">
        <div className="mb-2 flex justify-end">
          <TopBackButton />
        </div>
        <div className="text-center">
          <div className="mx-auto grid h-20 w-20 place-items-center rounded-3xl bg-gradient-to-br from-teal-600 to-teal-700 text-white shadow-[0_10px_20px_rgba(13,148,136,0.35)]">
            <img src='/public/cheese.svg' className="h-10 w-10" />
          </div>
          <h1 className="mt-5 text-2xl font-medium text-neutral-950">Есть алергены?</h1>
          <p className="mx-auto mt-3 max-w-[290px] text-xs leading-4 text-gray-500">
            Выбери продукты, на которые у тебя аллергия или непереносимость
          </p>
        </div>

        <section className="mt-5 rounded-2xl bg-white p-3 shadow-[0_10px_24px_rgba(0,0,0,0.06)]">
          <div className="grid grid-cols-3 gap-3">
            {ITEMS.map((it) => {
              const active = selectedSet.has(it.id)
              return (
                <button
                  key={it.id}
                  type="button"
                  onClick={() => toggle(it.id)}
                  className={cn(
                    'aspect-square rounded-3xl border p-2.5 text-center transition',
                    active
                      ? 'border-teal-600 bg-teal-600 text-white'
                      : 'border-emerald-200/60 bg-emerald-200/20 text-black',
                  )}
                >
                  <div
                    className={cn(
                      'mx-auto grid h-11 w-11 place-items-center rounded-2xl text-2xl',
                      active ? 'bg-white/20' : 'bg-transparent',
                    )}
                  >
                    {it.emoji}
                  </div>
                  <div className={cn('mt-2 text-xs font-medium', active ? 'text-white' : 'text-black')}>
                    {it.title}
                  </div>
                </button>
              )
            })}
          </div>
        </section>

        <section className="mt-5 rounded-2xl bg-gray-50 p-4 shadow-[0_10px_20px_rgba(0,0,0,0.07)]">
          <div className="text-xs font-medium text-black">Другое</div>
          <input
            value={other}
            onChange={(e) => setOther(e.target.value)}
            placeholder="Напиши например: лактоза, горчица и т.д."
            className="mt-3 w-full rounded-xl border border-gray-400/50 bg-white px-3 py-2.5 text-xs font-medium text-gray-700 outline-none transition placeholder:text-gray-500/60 focus:ring-2 focus:ring-teal-500/25"
          />
        </section>

        <button
          type="button"
          onClick={onContinue}
          className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-teal-600 to-teal-700 px-4 py-4 text-lg font-medium text-white shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1)]"
        >
          Показать мой рацион <Icon name="arrow-right" className="h-5 w-5" />
        </button>
      </div>

      <BottomNav />
    </div>
  )
}