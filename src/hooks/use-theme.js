import { useEffect, useState } from 'react'
import { DEFAULT_THEME_ID, THEMES } from '../lib/themes'

const STORAGE_KEY = 'illust-moji-calculator:theme'
const VALID_THEME_IDS = new Set(THEMES.map((theme) => theme.id))

// localStorage から復元。未保存・不正値ならデフォルトに落とす。
function readStoredTheme() {
  const saved = localStorage.getItem(STORAGE_KEY)
  return saved && VALID_THEME_IDS.has(saved) ? saved : DEFAULT_THEME_ID
}

// 選択中のテーマを <html data-theme> に反映し、localStorage に保存する。
export function useTheme() {
  const [themeId, setThemeId] = useState(readStoredTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = themeId
    localStorage.setItem(STORAGE_KEY, themeId)
  }, [themeId])

  return { themeId, setThemeId }
}
