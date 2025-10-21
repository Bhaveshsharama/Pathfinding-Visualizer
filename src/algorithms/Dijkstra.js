// Dijkstra's Algorithm for shortest path in a weighted grid maze
// Time Complexity: O((V + E) log V)
// Works with grid cells having { row, col, type, weight }

export function dijkstra(grid, start, end) {
  const numRows = grid.length
  const numCols = grid[0]?.length ?? 0

  const inBounds = (r, c) => r >= 0 && r < numRows && c >= 0 && c < numCols
  const isWalkable = (r, c) => grid[r][c].type !== 'wall'
  const getWeight = (r, c) => grid[r][c].weight || 1
  const key = (r, c) => `${r},${c}`

  if (!start || !end || !inBounds(start.row, start.col) || !inBounds(end.row, end.col)) {
    return { visitedOrder: [], path: [] }
  }

  const pq = []
  const distances = new Map()
  const parent = new Map()
  const visited = new Set()
  const visitedOrder = []

  // Initialize all distances to infinity
  for (let r = 0; r < numRows; r++) {
    for (let c = 0; c < numCols; c++) {
      distances.set(key(r, c), Infinity)
    }
  }

  distances.set(key(start.row, start.col), 0)
  pq.push({ dist: 0, coord: [start.row, start.col] })

  const directions = [
    [1, 0], [-1, 0], [0, 1], [0, -1]
  ]

  while (pq.length) {
    // Sort by current known distance
    pq.sort((a, b) => a.dist - b.dist)
    const { dist, coord } = pq.shift()
    const [r, c] = coord
    const coordKey = key(r, c)

    if (visited.has(coordKey)) continue

    // ✅ Only mark visited after ensuring we're processing correct node
    visited.add(coordKey)

    // Add to visual order
    if (!(r === start.row && c === start.col) && !(r === end.row && c === end.col)) {
      visitedOrder.push({ row: r, col: c })
    }

    // ✅ End reached: reconstruct the path
    if (r === end.row && c === end.col) {
      const path = []
      let cur = [end.row, end.col]
      const startKey = key(start.row, start.col)

      while (true) {
        const [cr, cc] = cur
        if (!(cr === start.row && cc === start.col) && !(cr === end.row && cc === end.col)) {
          path.push({ row: cr, col: cc })
        }
        if (key(cr, cc) === startKey) break
        const p = parent.get(key(cr, cc))
        if (!p) break
        cur = p
      }

      path.reverse()
      return { visitedOrder, path }
    }

    // Explore neighbors
    for (const [dr, dc] of directions) {
      const nr = r + dr
      const nc = c + dc
      if (!inBounds(nr, nc)) continue
      if (!isWalkable(nr, nc)) continue

      const neighborKey = key(nr, nc)
      if (visited.has(neighborKey)) continue

      const weight = getWeight(nr, nc)
      const newDist = dist + weight

      if (newDist < distances.get(neighborKey)) {
        distances.set(neighborKey, newDist)
        parent.set(neighborKey, [r, c])
        pq.push({ dist: newDist, coord: [nr, nc] })
      }
    }
  }

  return { visitedOrder, path: [] }
}
