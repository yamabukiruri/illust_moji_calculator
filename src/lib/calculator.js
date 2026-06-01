// 一般的な電卓の計算ロジック（1演算ずつのチェーン方式）。
// すべて純粋関数で、状態を受け取り新しい状態を返す。

const MAX_INPUT_LENGTH = 12

// 演算子 id から表示用グリフへの対応
export const OPERATOR_GLYPHS = {
  add: '+',
  subtract: '−',
  multiply: '×',
  divide: '÷',
}

export function createInitialState() {
  return {
    displayValue: '0', // 画面に表示中の数値文字列
    previousValue: null, // 直前に確定した値
    operator: null, // 選択中の演算子 id
    waitingForOperand: false, // 次の数字入力で表示をリセットするか
    error: false, // ゼロ除算などのエラー状態
  }
}

// 浮動小数の誤差を抑えつつ文字列へ整形する
function formatResult(value) {
  if (!Number.isFinite(value)) {
    return null // エラーを表す
  }
  // 小数の丸め誤差対策（例: 0.1 + 0.2）
  const rounded = Math.round((value + Number.EPSILON) * 1e10) / 1e10
  let text = String(rounded)
  // 桁あふれは指数表記でも残らないよう簡易的に切り詰める
  if (text.replace('-', '').replace('.', '').length > MAX_INPUT_LENGTH) {
    text = rounded.toPrecision(MAX_INPUT_LENGTH - 2)
    // toPrecision の余分な 0 を除去
    text = String(Number(text))
  }
  return text
}

function compute(leftValue, rightValue, operator) {
  switch (operator) {
    case 'add':
      return leftValue + rightValue
    case 'subtract':
      return leftValue - rightValue
    case 'multiply':
      return leftValue * rightValue
    case 'divide':
      return rightValue === 0 ? null : leftValue / rightValue
    default:
      return rightValue
  }
}

export function inputDigit(state, digit) {
  const baseState = state.error ? createInitialState() : state

  if (baseState.waitingForOperand) {
    return { ...baseState, displayValue: digit, waitingForOperand: false }
  }

  if (baseState.displayValue.replace('-', '').replace('.', '').length >= MAX_INPUT_LENGTH) {
    return baseState // 入力桁数の上限
  }

  const nextDisplay =
    baseState.displayValue === '0' ? digit : baseState.displayValue + digit
  return { ...baseState, displayValue: nextDisplay }
}

export function inputDecimal(state) {
  const baseState = state.error ? createInitialState() : state

  if (baseState.waitingForOperand) {
    return { ...baseState, displayValue: '0.', waitingForOperand: false }
  }

  if (baseState.displayValue.includes('.')) {
    return baseState
  }

  return { ...baseState, displayValue: baseState.displayValue + '.' }
}

export function chooseOperator(state, operatorId) {
  if (state.error) {
    return state
  }

  const inputValue = parseFloat(state.displayValue)

  // 演算子だけ押し替えた場合は演算子を差し替える
  if (state.operator && state.waitingForOperand) {
    return { ...state, operator: operatorId }
  }

  if (state.previousValue === null) {
    return {
      ...state,
      previousValue: inputValue,
      operator: operatorId,
      waitingForOperand: true,
    }
  }

  const result = compute(state.previousValue, inputValue, state.operator)
  const formatted = formatResult(result)
  if (formatted === null) {
    return { ...createInitialState(), displayValue: 'エラー', error: true }
  }

  return {
    ...state,
    previousValue: Number(formatted),
    displayValue: formatted,
    operator: operatorId,
    waitingForOperand: true,
  }
}

export function performEquals(state) {
  if (state.error || state.operator === null || state.previousValue === null) {
    return state
  }

  const inputValue = parseFloat(state.displayValue)
  const result = compute(state.previousValue, inputValue, state.operator)
  const formatted = formatResult(result)
  if (formatted === null) {
    return { ...createInitialState(), displayValue: 'エラー', error: true }
  }

  return {
    ...createInitialState(),
    displayValue: formatted,
    waitingForOperand: true,
  }
}

export function clear() {
  return createInitialState()
}
