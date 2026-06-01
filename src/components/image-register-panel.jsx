import { useRef } from 'react'
import { ALL_CHARACTERS } from '../lib/characters'

// 各文字に対応するイラスト画像を登録・削除するパネル。
function RegisterItem({ character, imageUrl, onRegister, onRemove }) {
  const fileInputRef = useRef(null)

  function handleFileChange(event) {
    const file = event.target.files?.[0]
    if (file) {
      onRegister(character.id, file)
    }
    // 同じファイルを連続選択しても change が発火するようリセット
    event.target.value = ''
  }

  return (
    <div className="register-item">
      <div className="register-item__preview">
        {imageUrl ? (
          <img src={imageUrl} alt={character.label} draggable={false} />
        ) : (
          <span className="register-item__placeholder">{character.glyph}</span>
        )}
      </div>
      <div className="register-item__label">{character.label}</div>
      <div className="register-item__actions">
        <button type="button" onClick={() => fileInputRef.current?.click()}>
          {imageUrl ? '変更' : '登録'}
        </button>
        {imageUrl && (
          <button
            type="button"
            className="register-item__remove"
            onClick={() => onRemove(character.id)}
          >
            削除
          </button>
        )}
      </div>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        hidden
        onChange={handleFileChange}
      />
    </div>
  )
}

export function ImageRegisterPanel({ imageUrls, onRegister, onRemove }) {
  return (
    <section className="register-panel">
      <h2 className="register-panel__title">イラスト文字を登録</h2>
      <p className="register-panel__hint">
        各文字に好きな画像を割り当てられます。画像はこのブラウザ内だけに保存されます。
      </p>
      <div className="register-panel__grid">
        {ALL_CHARACTERS.map((character) => (
          <RegisterItem
            key={character.id}
            character={character}
            imageUrl={imageUrls[character.id]}
            onRegister={onRegister}
            onRemove={onRemove}
          />
        ))}
      </div>
    </section>
  )
}
