// after hours palette, used by every hud element (matches the after-hours theme mod)
export const THEME = {
  bg: '#111418',
  panel: '#1a1f26',
  border: '#2a313b',
  text: '#e7e4de',
  muted: '#9ca6b3',
  accent: '#b99a68',
  ok: '#94ac83',
  warn: '#d6a95e',
  hot: '#c0776a',
} as const

const WARN_AT = 60
const HOT_AT = 85

export const levelColor = (percent: number) =>
  percent >= HOT_AT ? THEME.hot : percent >= WARN_AT ? THEME.warn : THEME.ok
