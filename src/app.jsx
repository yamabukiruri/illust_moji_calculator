import { useEffect, useReducer, useRef, useState } from 'react'
import './app.css'
import { CalculatorDisplay } from './components/calculator-display'
import { CalculatorKeypad } from './components/calculator-keypad'
import { ImageRegisterPanel } from './components/image-register-panel'
import { ThemePicker } from './components/theme-picker'
import {
  chooseOperator,
  clear,
  createInitialState,
  inputDecimal,
  inputDigit,
  performEquals,
} from './lib/calculator'
import { useImageStore } from './hooks/use-image-store'
import { useTheme } from './hooks/use-theme'

// キー操作の種別に応じて電卓ロジックを呼び分けるリデューサ
function calculatorReducer(state, action) {
  switch (action.type) {
    case 'digit':
      return inputDigit(state, action.charId)
    case 'decimal':
      return inputDecimal(state)
    case 'operator':
      return chooseOperator(state, action.charId)
    case 'equals':
      return performEquals(state)
    case 'clear':
      return clear()
    default:
      return state
  }
}

export default function App() {
  const [state, dispatch] = useReducer(calculatorReducer, undefined, createInitialState)
  const [isRegisterOpen, setIsRegisterOpen] = useState(false)
  const [isThemeOpen, setIsThemeOpen] = useState(false)
  const { imageUrls, isLoading, registerImage, removeImage } = useImageStore()
  const { themeId, setThemeId } = useTheme()
  const themeButtonRef = useRef(null)
  const themePopoverRef = useRef(null)

  // ポップオーバーの外側をクリックしたら閉じる（ボタン自身は除外）
  useEffect(() => {
    if (!isThemeOpen) return
    function handlePointerDown(event) {
      if (
        themePopoverRef.current?.contains(event.target) ||
        themeButtonRef.current?.contains(event.target)
      ) {
        return
      }
      setIsThemeOpen(false)
    }
    document.addEventListener('mousedown', handlePointerDown)
    return () => document.removeEventListener('mousedown', handlePointerDown)
  }, [isThemeOpen])

  function handleKeyPress(keyConfig) {
    dispatch({ type: keyConfig.type, charId: keyConfig.charId })
  }

  return (
    <div className="app">
      {isRegisterOpen ? (
        <ImageRegisterPanel
          imageUrls={imageUrls}
          onRegister={registerImage}
          onRemove={removeImage}
        />
      ) : (
        <main className="calculator">
          <CalculatorDisplay state={state} imageUrls={imageUrls} />
          <CalculatorKeypad imageUrls={imageUrls} onPress={handleKeyPress} />
          {isLoading && <p className="calculator__loading">画像を読み込み中…</p>}
        </main>
      )}

      <div className="app__actions">
        {!isRegisterOpen && (
          <button
            ref={themeButtonRef}
            type="button"
            className="app__toggle app__toggle--theme"
            onClick={() => setIsThemeOpen((open) => !open)}
            aria-expanded={isThemeOpen}
          >
            <svg
              className="app__toggle-icon"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
              <circle cx="9" cy="8.5" r="1.5" fill="currentColor" />
              <circle cx="15" cy="8.5" r="1.5" fill="currentColor" />
              <circle cx="9" cy="14" r="1.5" fill="currentColor" />
              <circle cx="15" cy="14" r="1.5" fill="currentColor" />
            </svg>
            テーマ
          </button>
        )}

        <button
          type="button"
          className="app__toggle"
          onClick={() => setIsRegisterOpen((open) => !open)}
        >
          {isRegisterOpen ? (
            '電卓にもどる'
          ) : (
            <>
              <svg
                className="app__toggle-icon"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  d="M12 5v14M5 12h14"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </svg>
              イラストを登録
            </>
          )}
        </button>
      </div>

      {isThemeOpen && (
        <div
          className="theme-popover"
          ref={themePopoverRef}
          role="dialog"
          aria-label="カラーテーマ"
        >
          <ThemePicker themeId={themeId} onSelect={setThemeId} />
        </div>
      )}
    </div>
  )
}
