import { useNavigate } from 'react-router-dom'
import { BottomNav, Icon, TopBackButton } from '../components/ui'

export function PremiumPage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-dvh bg-[#f5f7f6] text-[var(--tg-theme-text-color)]">
      <div className="mx-auto w-full max-w-[410px] px-4 pb-28 pt-10">
        <div className="mb-2 flex justify-end">
          <TopBackButton />
        </div>
        <header className="text-center">
          <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-gradient-to-br from-teal-600 to-teal-700 text-white shadow-[0_10px_20px_rgba(13,148,136,0.35)]">
            <Icon name="bolt" className="h-10 w-10" />
          </div>
          <h1 className="mt-6 text-[32px] font-medium leading-8 text-neutral-950">Открой доступ</h1>
          <p className="mt-2 text-[32px] font-medium leading-8 text-neutral-950">
            к ежедневным
            <br />
            планам
          </p>
          <p className="mt-4 text-xs leading-5 text-gray-500">
            Присоединяйся к 50 000+ пользователей,
            <br />
            достигающих своих целей
          </p>
        </header>

        <section className="mt-6 space-y-3">
          <FeatureRow
            title="Обновляется каждый день"
            subtitle="Новые идеи для блюд ежедневно в 8:00"
          />
          <FeatureRow
            title="Под твои калории"
            subtitle="Персонализировано под твою цель в 2350 ккал"
          />
          <FeatureRow
            title="Список покупок включен"
            subtitle="Автоматически сгенерированный список покупок"
          />
        </section>

        <section className="mt-5 rounded-3xl bg-gradient-to-b from-teal-600 to-teal-700 py-6 text-center text-white shadow-[0_10px_20px_rgba(0,0,0,0.12)]">
          <div className="text-5xl font-bold leading-10">100₽</div>
          <div className="mt-3 text-base opacity-90">неделя</div>
        </section>

        <button
          type="button"
          onClick={() => navigate('/meals')}
          className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-teal-600 to-teal-700 px-4 py-4 text-lg font-medium text-white shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1)]"
        >
          Оформить доступ <Icon name="arrow-right" className="h-5 w-5" />
        </button>

        <div className="mt-3 rounded-2xl border border-gray-400 bg-gray-50 p-1">
          <div className="mx-auto flex w-fit items-center gap-2 rounded-xl bg-white px-4 py-2">
            <span className="grid h-5 w-5 place-items-center rounded-full bg-teal-600/10 text-[10px] text-teal-700">
              🎁
            </span>
            <span className="text-xs text-black">3 дня БЕСПЛАТНО</span>
          </div>
        </div>
      </div>
      <BottomNav />
    </div>
  )
}

function FeatureRow({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="rounded-2xl bg-gray-50 px-3.5 py-3.5">
      <div className="flex items-start gap-3">
        <div className="mt-0.5 grid h-7 w-7 place-items-center rounded-full bg-teal-600 text-white">
        <Icon name="check" className="h-4 w-4" />
        </div>
        <div className="min-w-0">
          <div className="text-sm font-medium text-neutral-950">{title}</div>
          <div className="mt-1 text-xs text-gray-500">{subtitle}</div>
        </div>
      </div>
    </div>
  )
}

