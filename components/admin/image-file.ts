'use client'

/**
 * Resize an image in the browser before uploading it. Keeps product images
 * around 800px wide and in WebP, the same rule the original images follow.
 */
export async function prepareImage(file: File): Promise<string> {
  if (!file.type.startsWith('image/')) {
    throw new Error('Choose an image file.')
  }
  if (file.size > 8 * 1024 * 1024) {
    throw new Error('Choose an image smaller than 8 MB.')
  }

  const bitmap = await createImageBitmap(file)
  const width = Math.min(800, bitmap.width)
  const height = Math.round((bitmap.height / bitmap.width) * width)

  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const context = canvas.getContext('2d')
  if (!context) throw new Error('This browser could not prepare the image.')

  context.drawImage(bitmap, 0, 0, width, height)
  bitmap.close()

  const dataUrl = canvas.toDataURL('image/webp', 0.82)
  if (!dataUrl.startsWith('data:image/webp')) {
    throw new Error('This browser cannot make WebP images. Try Chrome or Edge.')
  }

  return dataUrl
}
