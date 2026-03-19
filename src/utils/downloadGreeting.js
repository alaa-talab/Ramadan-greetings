/** Max canvas side in pixels; larger images are scaled down to avoid mobile memory/canvas limits */
const MAX_CANVAS_SIDE = 1200

/**
 * Creates a data URL for a greeting image with a drawn name.
 * @param {string} imageUrl - URL of the greeting image (e.g. /greeting-1.png)
 * @param {string} name - User's name to draw on the image
 * @param {object} namePosition - { xPercent, yPercent, textAlign, textBaseline, fontSize, fontFamily, color, fontWeight }
 * @returns {Promise<string>} Data URL for the final PNG image
 */
export async function createGreetingDataUrl(imageUrl, name, namePosition) {
  const img = new Image()
  img.crossOrigin = 'anonymous'

  await new Promise((resolve, reject) => {
    img.onload = resolve
    img.onerror = () => reject(new Error('Failed to load image'))
    img.src = imageUrl
  })

  let width = img.naturalWidth
  let height = img.naturalHeight

  // Scale down if too large (avoids mobile canvas/memory limits, e.g. design 2)
  const maxSide = Math.max(width, height)
  if (maxSide > MAX_CANVAS_SIDE) {
    const scale = MAX_CANVAS_SIDE / maxSide
    width = Math.round(width * scale)
    height = Math.round(height * scale)
  }

  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')

  ctx.drawImage(img, 0, 0, width, height)

  const x = (namePosition.xPercent / 100) * width
  const y = (namePosition.yPercent / 100) * height

  // Scale font size proportionally when we scaled the image
  const scale = width / img.naturalWidth
  const fontSize = Math.round((namePosition.fontSize || 32) * scale)

  ctx.textAlign = namePosition.textAlign || 'center'
  ctx.textBaseline = namePosition.textBaseline || 'bottom'
  const weight = namePosition.fontWeight ? `${namePosition.fontWeight} ` : ''
  ctx.font = `${weight}${fontSize}px ${namePosition.fontFamily || 'Georgia, serif'}`
  ctx.fillStyle = namePosition.color || '#333'
  ctx.fillText(name.trim(), x, y)

  return canvas.toDataURL('image/png')
}

/**
 * Draws the greeting image and name on a canvas, then triggers download as PNG.
 * @param {string} imageUrl - URL of the greeting image (e.g. /greeting-1.png)
 * @param {string} name - User's name to draw on the image
 * @param {object} namePosition - { xPercent, yPercent, textAlign, textBaseline, fontSize, fontFamily, color, fontWeight }
 */
export async function downloadGreeting(imageUrl, name, namePosition) {
  const dataUrl = await createGreetingDataUrl(imageUrl, name, namePosition)
  const link = document.createElement('a')
  link.href = dataUrl
  link.download = `ramadan-greeting-${name.trim().replace(/\s+/g, '-') || 'download'}.png`
  link.click()
}
