// 電卓で扱う「イラスト文字」の対象一覧。
// id は IndexedDB のキー兼、画面表示時の文字との対応キーになる。
// glyph は画像未登録時に表示するフォールバック文字。
// display が true の文字は、結果表示エリアにも画像として描画される。

export const DIGIT_CHARACTERS = [
  { id: '0', glyph: '0', label: '0', display: true },
  { id: '1', glyph: '1', label: '1', display: true },
  { id: '2', glyph: '2', label: '2', display: true },
  { id: '3', glyph: '3', label: '3', display: true },
  { id: '4', glyph: '4', label: '4', display: true },
  { id: '5', glyph: '5', label: '5', display: true },
  { id: '6', glyph: '6', label: '6', display: true },
  { id: '7', glyph: '7', label: '7', display: true },
  { id: '8', glyph: '8', label: '8', display: true },
  { id: '9', glyph: '9', label: '9', display: true },
]

export const OPERATOR_CHARACTERS = [
  { id: 'add', glyph: '+', label: 'たす', display: true },
  { id: 'subtract', glyph: '−', label: 'ひく', display: true },
  { id: 'multiply', glyph: '×', label: 'かける', display: true },
  { id: 'divide', glyph: '÷', label: 'わる', display: true },
  { id: 'decimal', glyph: '.', label: '小数点', display: true },
  { id: 'equals', glyph: '=', label: 'こたえ', display: false },
  { id: 'clear', glyph: 'AC', label: 'クリア', display: false },
]

// エラー表示（0除算など）。キーには無いが結果表示には画像で出せる
export const ERROR_CHARACTER = { id: 'error', glyph: 'E', label: 'エラー', display: true }

// 全文字（画像登録パネルで列挙する用）
export const ALL_CHARACTERS = [...DIGIT_CHARACTERS, ...OPERATOR_CHARACTERS, ERROR_CHARACTER]

// 表示エリアに現れる1文字（'0'〜'9', '+', '−', '×', '÷', '.'）から
// 対応する文字定義 id を引くためのマップ。
export const GLYPH_TO_CHAR_ID = ALL_CHARACTERS.filter((character) => character.display).reduce(
  (map, character) => {
    map[character.glyph] = character.id
    return map
  },
  {},
)

// 計算結果の負号は ASCII の '-' になるため、ひく(subtract)の画像へ揃える
GLYPH_TO_CHAR_ID['-'] = 'subtract'
