import { THEMES } from '../lib/themes'

// 代表色のスウォッチを並べ、クリックでテーマを切り替えるパネル。
export function ThemePicker({ themeId, onSelect }) {
  return (
    <section className="theme-picker">
      <h2 className="theme-picker__title">カラーテーマ</h2>
      <div className="theme-picker__grid">
        {THEMES.map((theme) => {
          const isSelected = theme.id === themeId
          return (
            <button
              key={theme.id}
              type="button"
              className={`theme-picker__swatch${isSelected ? ' is-selected' : ''}`}
              style={{ background: theme.swatch }}
              onClick={() => onSelect(theme.id)}
              aria-label={theme.label}
              aria-pressed={isSelected}
              title={theme.label}
            />
          )
        })}
      </div>
    </section>
  )
}
