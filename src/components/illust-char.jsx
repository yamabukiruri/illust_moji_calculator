import { GLYPH_TO_CHAR_ID } from '../lib/characters'

// 1文字を「登録済みのイラスト画像」または「フォールバックのテキスト」で描画する。
// glyph: 表示したい文字（'0'〜'9', '+', '−', '×', '÷', '.', '-' など）
// imageUrls: { charId: objectUrl }
export function IllustChar({ glyph, imageUrls, size = 'medium' }) {
  const charId = GLYPH_TO_CHAR_ID[glyph]
  const imageUrl = charId ? imageUrls[charId] : undefined

  if (imageUrl) {
    return (
      <img
        className={`illust-char illust-char--${size}`}
        src={imageUrl}
        alt={glyph}
        draggable={false}
      />
    )
  }

  return <span className={`illust-char illust-char--text illust-char--${size}`}>{glyph}</span>
}
