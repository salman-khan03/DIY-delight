export const PRICES = {
  size: { Small: 10, Medium: 20, Large: 35 },
  color: { Red: 5, Blue: 5, Green: 5, Black: 8, Silver: 12, Yellow: 5, Orange: 5 },
  material: { Plastic: 5, Metal: 15, Rubber: 10 },
  handle: { None: 0, Single: 3, Double: 6, Rope: 4 },
  lid: { 'No Lid': 0, 'Snap Lid': 5, 'Lock Lid': 10 }
}

export const calcTotal = ({ size, color, material, handle, lid }) => {
  return (
    (PRICES.size[size] || 0) +
    (PRICES.color[color] || 0) +
    (PRICES.material[material] || 0) +
    (PRICES.handle[handle] || 0) +
    (PRICES.lid[lid] || 0)
  )
}
