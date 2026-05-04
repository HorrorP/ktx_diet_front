import { useEffect, useMemo, useState } from 'react'
import type { TelegramWebApp } from '../types/telegram'

function applyThemeVars(params?: Record<string, string>) {
  if (!params) return
  const root = document.documentElement
  const map: Record<string, string> = {
    bg_color: '--tg-theme-bg-color',
    text_color: '--tg-theme-text-color',
    hint_color: '--tg-theme-hint-color',
    link_color: '--tg-theme-link-color',
    button_color: '--tg-theme-button-color',
    button_text_color: '--tg-theme-button-text-color',
    secondary_bg_color: '--tg-theme-secondary-bg-color',
  }

  for (const [k, v] of Object.entries(params)) {
    const cssVar = map[k]
    if (cssVar && typeof v === 'string' && v.trim()) root.style.setProperty(cssVar, v)
  }
}

export function useTelegramWebApp() {
  const [webApp, setWebApp] = useState<TelegramWebApp | null>(null)

  useEffect(() => {
    const wa = window.Telegram?.WebApp ?? null
    setWebApp(wa)

    if (!wa) return
    try {
      wa.ready()
      applyThemeVars(wa.themeParams)
    } catch {
      // ignore (non-Telegram environment)
    }
  }, [])

  const user = useMemo(() => webApp?.initDataUnsafe?.user, [webApp])
  const initData = useMemo(() => webApp?.initData ?? '', [webApp])

  const haptics = useMemo(() => {
    return {
      impact: (style: 'light' | 'medium' | 'heavy' | 'rigid' | 'soft' = 'light') =>
        webApp?.HapticFeedback?.impactOccurred(style),
      notify: (type: 'error' | 'success' | 'warning' = 'success') =>
        webApp?.HapticFeedback?.notificationOccurred(type),
      selection: () => webApp?.HapticFeedback?.selectionChanged(),
    }
  }, [webApp])

  const controls = useMemo(() => {
    return {
      expand: () => webApp?.expand(),
      close: () => webApp?.close(),
      setColors: (opts: { header?: string; background?: string }) => {
        if (opts.header && webApp?.setHeaderColor) webApp.setHeaderColor(opts.header)
        if (opts.background && webApp?.setBackgroundColor) webApp.setBackgroundColor(opts.background)
      },
    }
  }, [webApp])

  return { webApp, user, initData, haptics, controls }
}

