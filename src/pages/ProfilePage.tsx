import { BottomNav, Icon, TopBackButton, cn } from '../components/ui'
import { useAppStore } from '../store/appStore'

const PLANS = [
  { id: 'week', title: '1 неделя', price: '100 ₽', hint: '100 ₽ / неделя' },
  { id: 'month', title: '1 месяц', price: '350 ₽', hint: '87,5 ₽ / неделя' },
  { id: 'quarter', title: '3 месяц', price: '900 ₽', hint: '75 ₽ / неделя' },
] as const

export function ProfilePage() {
  const userData = useAppStore((s) => s.userData)
  const name = 'Ярослав'
  const subtitle = 'Следи за собой и достигай целей'
  const sexLabel = userData.sex === 'male' ? 'Мужской' : userData.sex === 'female' ? 'Женский' : '—'

  const ageLabel = userData.age ? `${userData.age} лет` : '25 лет'
  const weightLabel = userData.weightKg ? `${userData.weightKg} кг` : '70 кг'
  const heightLabel = userData.heightCm ? `${userData.heightCm} см` : '175 см'
  const active = userData.activity ? `${userData.activity}`: 'ПАСИВ'

  return (
    <div className="min-h-dvh bg-[#f5f7f6] text-[var(--tg-theme-text-color)]">
      <div className="mx-auto w-full max-w-[410px] px-4 pb-28 pt-6">
        <div className="flex items-start justify-between">
          <h1 className="text-3xl font-medium leading-7 text-neutral-950">Профиль</h1>
          <TopBackButton />
        </div>

        <section className="mt-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-teal-600 to-teal-700 text-white shadow-[0_6px_18px_rgba(0,0,0,0.12)]">
              <Icon name="user" className="h-7 w-7" />
            </div>
            <div>
              <div className="text-base font-medium leading-7 text-black">{name}</div>
              <div className="text-[10px] leading-5 text-gray-500">{subtitle}</div>
            </div>
          </div>

          <button
            type="button"
            className="grid h-9 w-9 place-items-center rounded-full bg-teal-600/10 text-teal-600 active:bg-teal-600/20"
            aria-label="Редактировать"
          >
            <Icon name="edit" className="h-4 w-4" />
          </button>
        </section>

        <section className="mt-6">
          <div className="text-xs font-bold leading-7 text-black">Мои данные</div>
          <div className="mt-2 overflow-hidden rounded-[10px] border border-gray-200 bg-white">
            <InfoRow label="Возраст" value={ageLabel} icon="calendar" />
            <RowDivider />
            <InfoRow label="Вес" value={weightLabel} icon="weight" />
            <RowDivider />
            <InfoRow label="Рост" value={heightLabel} icon="height" />
            <RowDivider />
            <InfoRow label="Пол" value={sexLabel} icon="sex" />
            <RowDivider />
            <InfoRow label='Активность' value={active} icon='activity'/>
          </div>
        </section>

        <section className="mt-10">
          <div className="text-xs font-bold leading-7 text-black">Подписка</div>

          <div className="mt-4 flex items-start gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-teal-600 to-teal-700 text-white shadow-[0_6px_18px_rgba(0,0,0,0.12)]">
              <Icon name="spark" className="h-6 w-6" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <div className="text-xs font-bold leading-7 text-black">Pro-доступ</div>
                <span className="rounded-[20px] bg-slate-100 px-2 py-0.5 text-center text-[8px] font-medium leading-5 text-teal-600">
                  Активна
                </span>
              </div>
              <div className="mt-0.5 text-[8px] leading-5 text-gray-500">
                Доступ ко всем функиям и персональным планам
              </div>
            </div>
          </div>

          <div className="mt-6 rounded-[20px] bg-slate-100 px-4 py-3">
            <div className="flex items-start gap-3">
              <div className="grid h-9 w-9 place-items-center rounded-full bg-teal-600/10 text-teal-600">
                <Icon name="calculator" className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <div className="text-[10px] font-medium leading-7 text-black">
                  Подписка активна до 20.07.2025
                </div>
                <div className="text-[8px] leading-5 text-gray-500">Осталось 7 дней</div>
              </div>
            </div>
          </div>

          {/* ЗАГОЛОВОК КАК В МАКЕТЕ */}
          <div className="mt-4 text-center text-black text-xs font-bold leading-7">
            Продлить подписку
          </div>

          {/* КАРТОЧКИ КАК В МАКЕТЕ */}
          <div className="mt-4 flex items-center justify-center gap-3">
            {PLANS.map((plan, idx) => (
              <button
                key={plan.id}
                type="button"
                className={cn(
                  'w-24 h-16 relative rounded-[10px] outline outline-1 outline-offset-[-1px] overflow-hidden',
                  idx === 0
                    ? 'bg-slate-100 outline-emerald-400'
                    : 'outline-slate-200'
                )}
              >
                <div className="absolute top-0 left-1/2 -translate-x-1/2 text-[10px] font-bold leading-7 text-black">
                  {plan.title}
                </div>

                <div className="absolute top-[23px] left-1/2 -translate-x-1/2 text-xs font-medium leading-7 text-black">
                  {plan.price}
                </div>

                <div className="absolute top-[41px] left-1/2 -translate-x-1/2 text-[8px] font-medium leading-7 text-slate-500 whitespace-nowrap">
                  {plan.hint}
                </div>
              </button>
            ))}
          </div>

          <button
            type="button"
            className="mt-6 inline-flex w-full items-center justify-center rounded-2xl bg-gradient-to-r from-teal-600 to-teal-700 px-4 py-3 text-2xl font-medium text-white shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1)]"
          >
            Продлить подписку
          </button>
        </section>
      </div>

      <BottomNav />
    </div>
  )
}

function RowDivider() {
  return <div className="h-px bg-gray-200" />
}

function InfoRow({
  label,
  value,
  icon,
}: {
  label: string
  value: string
  icon: 'calendar' | 'weight' | 'height' | 'sex' | 'activity'
}) {
  const IconBox = ({ children }: { children: React.ReactNode }) => (
    <span className="grid h-9 w-9 place-items-center rounded-full bg-teal-600/10 text-teal-600">
      {children}
    </span>
  )

  return (
    <div className="flex items-center justify-between px-4 py-3">
      <div className="flex items-center gap-3">
        {icon === 'calendar' && (
          <IconBox>
            <span className="text-xs">📅</span>
          </IconBox>
        )}
        {icon === 'weight' && (
          <IconBox>
            <span className="text-xs">⚖️</span>
          </IconBox>
        )}
        {icon === 'height' && (
          <IconBox>
            <span className="text-xs">📏</span>
          </IconBox>
        )}
        {icon === 'sex' && (
          <IconBox>
            <span className="text-xs">⚥</span>
          </IconBox>
        )}
          {icon === 'activity' && (
          <IconBox>
            <span className="text-xs">⚥</span>
          </IconBox>
        )}
        <div className="text-sm font-medium leading-7 text-black">{label}</div>
      </div>

      <div className="inline-flex items-center gap-2 text-sm font-medium leading-7 text-gray-400">
        {value}
        <span className="text-gray-400">›</span>
      </div>
    </div>
  )
}