import { Link, useLocation, useNavigate } from 'react-router-dom'

export function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(' ')
}

export function Page({
  title,
  right,
  children,
  withNav = true,
}: {
  title?: string
  right?: React.ReactNode
  children: React.ReactNode
  withNav?: boolean
}) {
  return (
    <div className="min-h-dvh bg-[#f3f4f6] text-[var(--tg-theme-text-color)]">
      <div className={cn('mx-auto w-full max-w-[410px] px-4', withNav ? 'pb-28' : 'pb-12', 'pt-6')}>
        {(title || right) && (
          <div className="mb-5 flex items-center justify-between">
            {title ? <h1 className="text-2xl font-semibold">{title}</h1> : <div />}
            {right}
          </div>
        )}
        {children}
      </div>
      {withNav && <BottomNav />}
    </div>
  )
}

export function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        'rounded-2xl bg-white p-5 shadow-[0_6px_18px_rgba(15,23,42,0.06)]',
        className,
      )}
    >
      {children}
    </div>
  )
}

export function PrimaryButton({
  children,
  onClick,
  className,
  type = 'button',
  disabled,
}: {
  children: React.ReactNode
  onClick?: () => void
  className?: string
  type?: 'button' | 'submit'
  disabled?: boolean
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'inline-flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-4 text-base font-semibold text-white shadow-[0_6px_18px_rgba(16,185,129,0.35)]',
        disabled ? 'bg-teal-600/50' : 'bg-teal-600 active:bg-teal-700',
        className,
      )}
    >
      {children}
    </button>
  )
}

export function Icon({
  name,
  className,
}: {
  name:
    | 'home'
    | 'calculator'
    | 'profile'
    | 'refresh'
    | 'edit'
    | 'spark'
    | 'no-grain'
    | 'bolt'
    | 'check'
    | 'arrow-right'
    | 'arrow-left'
    | 'user'
  className?: string
}) {
  const common = cn('h-5 w-5', className)
  // Minimal inline icons (no external deps)
  switch (name) {
    case 'home':
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 10.5 12 3l9 7.5V21a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z" />
        </svg>
      )
    case 'calculator':
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />
          <path d="M8 7h8" />
          <path d="M8 11h2M12 11h2M16 11h0" />
          <path d="M8 15h2M12 15h2M16 15h0" />
        </svg>
      )
    case 'profile':
    case 'user':
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M20 21a8 8 0 1 0-16 0" />
          <circle cx="12" cy="8" r="4" />
        </svg>
      )
    case 'refresh':
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 12a9 9 0 0 1-15.3 6.3" />
          <path d="M3 12a9 9 0 0 1 15.3-6.3" />
          <path d="M6 18v-4h-4" />
          <path d="M18 6v4h4" />
        </svg>
      )
    case 'edit':
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 20h9" />
          <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" />
        </svg>
      )
    case 'spark':
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M13 2 3 14h9l-1 8 10-12h-9z" />
        </svg>
      )
    case 'bolt':
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M13 2 3 14h9l-1 8 10-12h-9z" />
        </svg>
      )
    case 'no-grain':
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M7 20c4-2 10-6 10-12a5 5 0 0 0-10 0c0 6 6 10 10 12" />
          <path d="M4 4l16 16" />
        </svg>
      )
    case 'check':
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M20 6 9 17l-5-5" />
        </svg>
      )
    case 'arrow-right':
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M5 12h14" />
          <path d="m13 5 7 7-7 7" />
        </svg>
      )
    case 'arrow-left':
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M19 12H5" />
          <path d="m11 19-7-7 7-7" />
        </svg>
      )
  }
}

export function TopBackButton() {
  const navigate = useNavigate()

  return (
    <button
      type="button"
      onClick={() => navigate(-1)}
      className="grid h-9 w-9 place-items-center rounded-full bg-teal-600/10 text-teal-600 transition active:bg-teal-600/20"
      aria-label="Назад"
    >
      <Icon name="arrow-left" className="h-4.5 w-4.5" />
    </button>
  )
}

export function BottomNav() {
  const { pathname } = useLocation()
  const linkBase = 'flex flex-1 flex-col items-center justify-center gap-1 py-2.5 text-xs transition-colors'
  const iconBase = 'h-5.5 w-5.5'

  const activeKey: 'home' | 'calculator' | 'profile' =
    pathname.startsWith('/profile')
      ? 'profile'
      : pathname.startsWith('/meals') || pathname.startsWith('/meal/')
        ? 'home'
        : 'calculator'

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-black/5 bg-white shadow-[0_-4px_14px_rgba(15,23,42,0.06)]">
      <div className="mx-auto grid w-full max-w-[410px] grid-cols-3 px-6">
        <Link to="/meals" className={cn(linkBase, activeKey === 'home' ? 'text-teal-600' : 'text-[var(--tg-theme-hint-color)]')}>
          <Icon name="home" className={iconBase} />
          Главная
        </Link>
        <Link
          to="/plan"
          className={cn(linkBase, activeKey === 'calculator' ? 'text-teal-600' : 'text-[var(--tg-theme-hint-color)]')}
        >
          <Icon name="calculator" className={iconBase} />
          Калькулятор
        </Link>
        <Link
          to="/profile"
          className={cn(linkBase, activeKey === 'profile' ? 'text-teal-600' : 'text-[var(--tg-theme-hint-color)]')}
        >
          <Icon name="profile" className={iconBase} />
          Профиль
        </Link>
      </div>
      <div className="pb-[max(env(safe-area-inset-bottom),0px)]" />
    </div>
  )
}

