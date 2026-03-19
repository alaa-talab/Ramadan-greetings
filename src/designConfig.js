/**
 * Per-design config: where and how the name is drawn on each greeting image.
 * Adjust xPercent, yPercent, fontSize, and color to match each design.
 */
export const DESIGNS = [
  {
    id: '1',
    imageUrl: '/greeting-1.png',
    label: 'التصميم ١',
    // Name position and style (percent 0–100; 50 = center)
    namePosition: {
      xPercent: 50,
      yPercent: 76,
      textAlign: 'center',
      textBaseline: 'bottom',
      fontSize: 268,
      fontWeight: 'bold',
      fontFamily: 'Cairo, sans-serif',
      color: '#ffffff',
    },
  },
  {
    id: '2',
    imageUrl: '/greeting-2.png',
    label: 'التصميم ٢',
    namePosition: {
      xPercent: 50,
      yPercent: 62,
      textAlign: 'center',
      textBaseline: 'bottom',
      fontSize: 178,
      fontWeight: 'bold',
      fontFamily: 'Cairo, sans-serif',
      color: '#ffffff',
    },
  },
]
