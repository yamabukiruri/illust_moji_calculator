import { useReducer, useState } from 'react'
import './app.css'
import { CalculatorDisplay } from './components/calculator-display'
import { CalculatorKeypad } from './components/calculator-keypad'
import { ImageRegisterPanel } from './components/image-register-panel'
import {
  chooseOperator,
  clear,
  createInitialState,
  inputDecimal,
  inputDigit,
  performEquals,
} from './lib/calculator'
import { useImageStore } from './hooks/use-image-store'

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
  const { imageUrls, isLoading, registerImage, removeImage } = useImageStore()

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
  )
}
