import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Icon, TopBackButton, cn } from '../components/ui'
import { useTelegramWebApp } from '../hooks/useTelegramWebApp'
import { useAppStore } from '../store/appStore'
import type { Sex } from '../types/app'
import { calculateBmrMifflinStJeor, roundCalories } from '../utils/calories'

type FieldErrors = Partial<Record<'age' | 'weightKg' | 'heightCm' | 'sex', string>>
const ACTIVITY_LEVELS = [
  { value: 1.2, label: 'Сидячий образ', description: 'Минимум нагрузок' },
  { value: 1.375, label: 'Лёгкая активность', description: 'Упражнения 1-3 раза в неделю' },
  { value: 1.55, label: 'Средняя активность', description: 'Тренировки 3-5 раз в неделю' },
  { value: 1.725, label: 'Высокая активность', description: 'Тяжелые нагрузки 6-7 раз в неделю' },
  { value: 1.9, label: 'Очень высокая', description: 'Профессиональный спорт / тяжелая работа' },
]

export function CalculatorPage() {
  const navigate = useNavigate()
  const { haptics } = useTelegramWebApp()

  const storeUserData = useAppStore((s) => s.userData)
  const setUserData = useAppStore((s) => s.setUserData)
  const setDailyNorm = useAppStore((s) => s.setDailyNorm)

  const [activity, setActivity] = useState<number>(storeUserData.activity ?? 1.2)

  const [age, setAge] = useState<number>(Number(storeUserData.age ?? 25))
  const [weightKg, setWeightKg] = useState<number>(Number(storeUserData.weightKg ?? 70))
  const [heightCm, setHeightCm] = useState<number>(Number(storeUserData.heightCm ?? 175))
  const [sex, setSex] = useState<Sex>((storeUserData.sex as Sex) ?? 'male')
  const [errors, setErrors] = useState<FieldErrors>({})

  const accent = 'bg-teal-600 active:bg-teal-700'

  const computedCalories = useMemo(() => {
    const bmr = calculateBmrMifflinStJeor({ age, weightKg, heightCm, sex, activity })
    return roundCalories(bmr)
  }, [age, weightKg, heightCm, sex, activity])

  function validate(): FieldErrors {
    const e: FieldErrors = {}
    if (!Number.isFinite(age) || age <= 0) e.age = 'Укажи возраст'
    if (!Number.isFinite(weightKg) || weightKg <= 0) e.weightKg = 'Укажи вес'
    if (!Number.isFinite(heightCm) || heightCm <= 0) e.heightCm = 'Укажи рост'
    if (!sex) e.sex = 'Выбери пол'
    return e
  }

  function onSubmit() {
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length) {
      haptics.notify('error')
      return
    }

    const calories = computedCalories

    const proteinG = Math.round(((calories * 0.3) / 4) * 10) / 10
    const fatG = Math.round(((calories * 0.3) / 9) * 10) / 10
    const carbsG = Math.round(((calories * 0.4) / 4) * 10) / 10

    setUserData({ age, weightKg, heightCm, sex , activity})
    setDailyNorm({ calories, macros: { proteinG, fatG, carbsG } })
    haptics.impact('soft')
    navigate('/plan')
  }

  return (
    <div className="min-h-dvh bg-[#f5f7f6] px-3 py-4 text-[var(--tg-theme-text-color)]">
      <div className="mx-auto w-full max-w-[390px] rounded-[28px] bg-white px-5 pb-8 pt-10 shadow-[0_10px_28px_rgba(15,23,42,0.1)]">
        <div className="mb-2 flex justify-end">
          <TopBackButton />
        </div>
        <header className="text-center">
          <div className="mx-auto grid h-20 w-20 place-items-center rounded-3xl bg-gradient-to-br from-teal-600 to-teal-700 text-white shadow-[0_12px_26px_rgba(13,148,136,0.35)]">
            <img src="/public/calculator.svg"  className="h-10 w-10" />
          </div>
          <h1 className="mt-6 text-[32px] font-medium leading-8 text-neutral-950">Привет!</h1>
          <p className="mt-2 text-[32px] font-medium leading-8 text-neutral-950">
            Рассчитаем твои
            <br />
            калории
          </p>
          <p className="mt-4 text-xs leading-5 text-gray-500">
            Получи персональную дневную норму
            <br />
            калорий
          </p>
        </header>

        <section className="mt-8 space-y-4">
          <Field
            label="Возраст"
            value={Number.isFinite(age) ? age : ''}
            onChange={(v) => setAge(v)}
            error={errors.age}
          />

          <Field
            label="Вес (кг)"
            value={Number.isFinite(weightKg) ? weightKg : ''}
            onChange={(v) => setWeightKg(v)}
            error={errors.weightKg}
          />

          <Field
            label="Рост (см)"
            value={Number.isFinite(heightCm) ? heightCm : ''}
            onChange={(v) => setHeightCm(v)}
            error={errors.heightCm}
          />


          <div className="pt-1">
            <div className="mb-2 text-xs font-medium text-gray-700">Пол</div>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  setSex('male')
                  haptics.selection()
                }}
                className={cn(
                  'rounded-2xl py-3 text-sm font-medium transition',
                  sex === 'male'
                    ? 'bg-teal-600 text-white shadow-[0_8px_16px_rgba(13,148,136,0.3)]'
                    : 'bg-gray-50 text-gray-700 outline outline-1 outline-gray-200',
                )}
              >
                Мужской
              </button>
              <button
                type="button"
                onClick={() => {
                  setSex('female')
                  haptics.selection()
                }}
                className={cn(
                  'rounded-2xl py-3 text-sm font-medium transition',
                  sex === 'female'
                    ? 'bg-teal-600 text-white shadow-[0_8px_16px_rgba(13,148,136,0.3)]'
                    : 'bg-gray-50 text-gray-700 outline outline-1 outline-gray-200',
                )}
              >
                Женский
              </button>
            </div>
            {errors.sex && <div className="mt-1 text-xs text-rose-600">{errors.sex}</div>}
            <div className="pt-1">
          <div className="mb-2 text-xs font-medium text-gray-700">Активность</div>
              <div className="relative">
                <select
                  value={activity}
                  onChange={(e) => {
                    setActivity(Number(e.target.value))
                    haptics.selection()
                  }}
                  className="w-full appearance-none rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm outline-none transition focus:ring-2 focus:ring-teal-500/30"
                >
                  {ACTIVITY_LEVELS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
    
                <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
                  <Icon name="arrow-right" className="h-4 w-4 rotate-90" /> 
                </div>
              </div>
            
            
                <p className="mt-1.5 px-1 text-[10px] leading-3 text-gray-500 italic">
                  {ACTIVITY_LEVELS.find(a => a.value === activity)?.description}
                </p>
              </div>
          </div>
          <button
            type="button"
            onClick={onSubmit}
            className={cn(
              'mt-2 inline-flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-4 text-base font-medium text-white shadow-[0_10px_20px_rgba(13,148,136,0.35)] transition active:scale-[0.99]',
              'bg-gradient-to-r from-teal-600 to-teal-700',
              accent,
            )}
          >
            Рассчитать норму <Icon name="arrow-right" className="h-5 w-5" />
          </button>
        </section>
      </div>
    </div>
  )
}

function Field({
  label,
  value,
  onChange,
  error,
}: {
  label: string
  value: number | ''
  onChange: (v: number) => void
  error?: string
}) {
  return (
    <label className="block">
      <div className="mb-2 text-xs font-medium text-gray-700">{label}</div>

      <div className="relative">
        <input
          type="number"
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="
            w-full
            rounded-2xl
            border
            border-gray-200
            bg-white
            px-4
            py-3.5
            text-sm
            outline-none
            transition
            focus:ring-2
            focus:ring-teal-500/30
          "
        />
      </div>

      {error && <div className="mt-1 text-xs text-rose-600">{error}</div>}
    </label>
  )
}