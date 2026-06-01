import { ALL_CHARACTERS } from '../lib/characters'

// id から文字定義（glyph/label）を引く
const CHARACTER_BY_ID = ALL_CHARACTERS.reduce((map, character) => {
  map[character.id] = character
  return map
}, {})

// キーパッドの並び。type は親へ伝える操作種別。
const KEYPAD_LAYOUT = [
  { charId: 'clear', type: 'clear', variant: 'function', span: 3 },
  { charId: 'divide', type: 'operator', variant: 'operator' },
  { charId: '7', type: 'digit', variant: 'digit' },
  { charId: '8', type: 'digit', variant: 'digit' },
  { charId: '9', type: 'digit', variant: 'digit' },
  { charId: 'multiply', type: 'operator', variant: 'operator' },
  { charId: '4', type: 'digit', variant: 'digit' },
  { charId: '5', type: 'digit', variant: 'digit' },
  { charId: '6', type: 'digit', variant: 'digit' },
  { charId: 'subtract', type: 'operator', variant: 'operator' },
  { charId: '1', type: 'digit', variant: 'digit' },
  { charId: '2', type: 'digit', variant: 'digit' },
  { charId: '3', type: 'digit', variant: 'digit' },
  { charId: 'add', type: 'operator', variant: 'operator' },
  { charId: '0', type: 'digit', variant: 'digit', span: 2 },
  { charId: 'decimal', type: 'decimal', variant: 'digit' },
  { charId: 'equals', type: 'equals', variant: 'equals' },
]

function KeyButton({ keyConfig, imageUrls, onPress }) {
  const character = CHARACTER_BY_ID[keyConfig.charId]
  const imageUrl = imageUrls[keyConfig.charId]

  return (
    <button
      type="button"
      className={`keypad__key keypad__key--${keyConfig.variant}`}
      style={keyConfig.span ? { gridColumn: `span ${keyConfig.span}` } : undefined}
      onClick={() => onPress(keyConfig)}
      aria-label={character.label}
    >
      {imageUrl ? (
        <img className="keypad__key-image" src={imageUrl} alt={character.label} draggable={false} />
      ) : (
        <span className="keypad__key-text">{character.glyph}</span>
      )}
    </button>
  )
}

export function CalculatorKeypad({ imageUrls, onPress }) {
  return (
    <div className="keypad">
      {KEYPAD_LAYOUT.map((keyConfig) => (
        <KeyButton
          key={keyConfig.charId}
          keyConfig={keyConfig}
          imageUrls={imageUrls}
          onPress={onPress}
        />
      ))}
    </div>
  )
}
