import { useCallback, useEffect, useRef, useState } from 'react'
import { deleteImage, loadAllImages, saveImage } from '../lib/image-store'

// IndexedDB に保存した画像 Blob を読み込み、表示用の Object URL を React 側へ供給するフック。
// imageUrls は { charId: objectUrl } 形式。
export function useImageStore() {
  const [imageUrls, setImageUrls] = useState({})
  const [isLoading, setIsLoading] = useState(true)
  // 解放対象の Object URL を保持しておき、差し替え・アンマウント時に revoke する
  const urlsRef = useRef({})

  const replaceUrl = useCallback((charId, blob) => {
    setImageUrls((previous) => {
      const next = { ...previous }
      const oldUrl = urlsRef.current[charId]
      if (oldUrl) {
        URL.revokeObjectURL(oldUrl)
      }
      if (blob) {
        const newUrl = URL.createObjectURL(blob)
        urlsRef.current[charId] = newUrl
        next[charId] = newUrl
      } else {
        delete urlsRef.current[charId]
        delete next[charId]
      }
      return next
    })
  }, [])

  useEffect(() => {
    let isMounted = true
    loadAllImages()
      .then((images) => {
        if (!isMounted) {
          return
        }
        const urls = {}
        Object.entries(images).forEach(([charId, blob]) => {
          const url = URL.createObjectURL(blob)
          urls[charId] = url
        })
        urlsRef.current = urls
        setImageUrls(urls)
      })
      .catch((error) => {
        console.error('画像の読み込みに失敗しました', error)
      })
      .finally(() => {
        if (isMounted) {
          setIsLoading(false)
        }
      })

    const urlsToRevoke = urlsRef.current
    return () => {
      isMounted = false
      Object.values(urlsToRevoke).forEach((url) => URL.revokeObjectURL(url))
    }
  }, [])

  const registerImage = useCallback(
    async (charId, blob) => {
      await saveImage(charId, blob)
      replaceUrl(charId, blob)
    },
    [replaceUrl],
  )

  const removeImage = useCallback(
    async (charId) => {
      await deleteImage(charId)
      replaceUrl(charId, null)
    },
    [replaceUrl],
  )

  return { imageUrls, isLoading, registerImage, removeImage }
}
