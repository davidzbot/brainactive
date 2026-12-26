import Taro from '@tarojs/taro'
import { getTheme, setTheme, ThemeMode } from './storage'

export type { ThemeMode }

let systemListenerRegistered = false

export function isSystemDark(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

export function resolveIsDark(mode: ThemeMode = getTheme()): boolean {
  if (mode === 'dark') return true
  if (mode === 'light') return false
  return isSystemDark()
}

export function applyTheme(mode: ThemeMode = getTheme()): boolean {
  const dark = resolveIsDark(mode)

  if (typeof document !== 'undefined') {
    document.body.classList.toggle('dark', dark)
    document.documentElement.classList.toggle('dark', dark)
    document.documentElement.style.colorScheme = dark ? 'dark' : 'light'

    let meta = document.querySelector('meta[name="theme-color"]') as HTMLMetaElement | null
    if (!meta) {
      meta = document.createElement('meta')
      meta.name = 'theme-color'
      document.head.appendChild(meta)
    }
    meta.content = dark ? '#081120' : '#F8FAFC'
  }

  try {
    Taro.setNavigationBarColor({
      frontColor: dark ? '#ffffff' : '#000000',
      backgroundColor: dark ? '#0f172a' : '#f8fafc'
    }).catch(() => {})
  } catch {
    // Non-critical on H5
  }

  return dark
}

export function updateTheme(mode: ThemeMode): boolean {
  setTheme(mode)
  return applyTheme(mode)
}

export function initTheme(): void {
  applyTheme(getTheme())

  if (systemListenerRegistered || typeof window === 'undefined' || !window.matchMedia) return
  const mq = window.matchMedia('(prefers-color-scheme: dark)')
  const handleChange = () => {
    if (getTheme() === 'system') {
      applyTheme('system')
    }
  }
  if (typeof mq.addEventListener === 'function') {
    mq.addEventListener('change', handleChange)
    systemListenerRegistered = true
  } else if (typeof (mq as any).addListener === 'function') {
    ;(mq as any).addListener(handleChange)
    systemListenerRegistered = true
  }
}
