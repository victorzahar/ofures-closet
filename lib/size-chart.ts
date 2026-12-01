export type SizeRow = {
  size: string
  bust: [number, number]
  waist: [number, number]
  hips: [number, number]
}

/**
 * The size chart from the client. The table and the "find my size" helper
 * both read this, so they can never show different numbers.
 *
 * This recommends a size to ask about. It never says the size is available.
 */
export const sizeChart: SizeRow[] = [
  { size: 'S', bust: [83, 90], waist: [66, 74], hips: [90, 98] },
  { size: 'M', bust: [90, 97], waist: [74, 80], hips: [98, 104] },
  { size: 'L', bust: [97, 104], waist: [80, 88], hips: [104, 112] },
  { size: 'XL', bust: [104, 113], waist: [88, 98], hips: [112, 119] },
  { size: 'XXL', bust: [113, 123], waist: [98, 108], hips: [119, 127] },
]

type Measurements = { bust: number; waist: number; hips: number }

function distance(value: number, [low, high]: [number, number]): number {
  if (value < low) return low - value
  if (value > high) return value - high
  return 0
}

export type SizeMatch = {
  size: string
  /** True when every measurement sits inside that size's ranges. */
  exact: boolean
  /** Largest gap in cm between a measurement and the size's range. */
  gap: number
}

export function closestSize(measurements: Measurements): SizeMatch {
  let best: SizeMatch = { size: sizeChart[0].size, exact: false, gap: Infinity }
  let bestTotal = Infinity

  for (const row of sizeChart) {
    const gaps = [
      distance(measurements.bust, row.bust),
      distance(measurements.waist, row.waist),
      distance(measurements.hips, row.hips),
    ]
    const total = gaps[0] + gaps[1] + gaps[2]
    const gap = Math.max(...gaps)

    // Ranges touch at their edges (S ends at 90, M starts at 90), so a
    // measurement on the line matches both. The guide says to take the larger
    // size, so a tie is won by the later, larger row.
    if (total <= bestTotal) {
      bestTotal = total
      best = { size: row.size, exact: total === 0, gap }
    }
  }

  return best
}
