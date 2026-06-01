import { OPERATOR_GLYPHS } from '../lib/calculator'
import { IllustChar } from './illust-char'

// 電卓の表示部。メインの数値も、補助行の「直前の値＋演算子」も
// すべてイラスト文字（画像）で描画する。
export function CalculatorDisplay({ state, imageUrls }) {
  const { displayValue, previousValue, operator, error } = state

  const subExpression =
    previousValue !== null && operator
      ? `${previousValue}${OPERATOR_GLYPHS[operator] ?? ''}`
      : ''

  return (
    <div className="calculator-display">
      <div className="calculator-display__sub">
        {[...subExpression].map((glyph, index) => (
          <IllustChar key={index} glyph={glyph} imageUrls={imageUrls} size="small" />
        ))}
      </div>
      <div className={`calculator-display__main ${error ? 'is-error' : ''}`}>
        {[...displayValue].map((glyph, index) => (
          // 小数点は他の文字より小さく表示する
          <IllustChar
            key={index}
            glyph={glyph}
            imageUrls={imageUrls}
            size={glyph === '.' ? 'small' : 'large'}
          />
        ))}
      </div>
    </div>
  )
}
