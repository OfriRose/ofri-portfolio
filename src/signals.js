// Illustrative power in arbitrary units. Each pair of half-cycles has
// equal and opposite deviations from 50, even as the envelope changes.
function signal(amplitude) {
  const values = []
  for (let cycle = 0; cycle < 36; cycle++) {
    const half = Array.from({ length: 6 }, (_, i) =>
      Math.round(amplitude(cycle) * Math.sin(i * Math.PI / 6)))
    values.push(...half.map(x => 50 + x), ...half.map(x => 50 - x))
  }
  return [...values, 50]
}

const peak = (x, center, width) => Math.exp(-(((x - center) / width) ** 2))

export const signals = [
  signal(x => 5 + 5 * Math.sin(x * 1.7) ** 2 + 36 * peak(x, 7, 2.1)
    + 17 * peak(x, 16, 1.7) + 39 * peak(x, 25, 2.7) + 14 * peak(x, 32, 1.5)),
  signal(x => 5 + 6 * Math.cos(x * 1.2) ** 2 + 22 * peak(x, 4, 3.1)
    + 30 * peak(x, 16, 4.5) + 24 * peak(x, 30, 3.6)),
]

export const mean = values => values.reduce((sum, x) => sum + x, 0) / values.length
