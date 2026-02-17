/**
 * Draws the greeting image and name on a canvas, then triggers download as PNG.
 * @param {string} imageUrl - URL of the greeting image (e.g. /greeting-1.png)
 * @param {string} name - User's name to draw on the image
 * @param {object} namePosition - { xPercent, yPercent, textAlign, textBaseline, fontSize, fontFamily, color }
 */
export async function downloadGreeting(imageUrl, name, namePosition) {
  const img = new Image()
  img.crossOrigin = 'anonymous'

  await new Promise((resolve, reject) => {
    img.onload = resolve
    img.onerror = () => reject(new Error('Failed to load image'))
    img.src = imageUrl
  })

  const width = img.naturalWidth
  const height = img.naturalHeight

  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')

  ctx.drawImage(img, 0, 0)

  const x = (namePosition.xPercent / 100) * width
  const y = (namePosition.yPercent / 100) * height

  ctx.textAlign = namePosition.textAlign || 'center'
  ctx.textBaseline = namePosition.textBaseline || 'bottom'
  const weight = namePosition.fontWeight ? `${namePosition.fontWeight} ` : ''
  ctx.font = `${weight}${namePosition.fontSize || 32}px ${namePosition.fontFamily || 'Georgia, serif'}`
  ctx.fillStyle = namePosition.color || '#333'
  ctx.fillText(name.trim(), x, y)

  const dataUrl = canvas.toDataURL('image/png')
  const link = document.createElement('a')
  link.href = dataUrl
  link.download = `ramadan-greeting-${name.trim().replace(/\s+/g, '-') || 'download'}.png`
  link.click()
}
