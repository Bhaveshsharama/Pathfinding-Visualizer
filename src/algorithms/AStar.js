// A* Algorithm for shortest path in weighted grid using Manhattan heuristic
// Time Complexity: O((V + E) log V)
// Works with grid cells having { row, col, type, weight }

export function astar(grid, start, end) {
  const numRows = grid.length
  const numCols = grid[0]?.length ?? 0

  const inBounds = (r, c) => r >= 0 && r < numRows && c >= 0 && c < numCols
  const isWalkable = (r, c) => grid[r][c].type !== 'wall'
  const getWeight = (r, c) => grid[r][c].weight || 1
  const key = (r, c) => `${r},${c}`

  if (!start || !end || !inBounds(start.row, start.col) || !inBounds(end.row, end.col)) {
    return { visitedOrder: [], path: [] }
  }

  // Manhattan distance heuristic
  const heuristic = (r1, c1, r2, c2) => Math.abs(r1 - r2) + Math.abs(c1 - c2)

  const pq = []
  const gScore = new Map()
  const fScore = new Map()
  const parent = new Map()
  const visited = new Set()
  const visitedOrder = []

  for (let r = 0; r < numRows; r++) {
    for (let c = 0; c < numCols; c++) {
      gScore.set(key(r, c), Infinity)
      fScore.set(key(r, c), Infinity)
    }
  }

  const startKey = key(start.row, start.col)
  gScore.set(startKey, 0)
  fScore.set(startKey, heuristic(start.row, start.col, end.row, end.col))
  pq.push({ fScore: fScore.get(startKey), coord: [start.row, start.col] })

  const directions = [
    [1, 0], [-1, 0], [0, 1], [0, -1]
  ]

  while (pq.length) {
    pq.sort((a, b) => a.fScore - b.fScore)
    const { coord } = pq.shift()
    const [r, c] = coord
    const coordKey = key(r, c)

    if (visited.has(coordKey)) continue

    // ✅ Check goal before marking visited
    if (r === end.row && c === end.col) {
      const path = []
      let cur = [end.row, end.col]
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

    visited.add(coordKey)

    if (!(r === start.row && c === start.col) && !(r === end.row && c === end.col)) {
      visitedOrder.push({ row: r, col: c })
    }

    for (const [dr, dc] of directions) {
      const nr = r + dr
      const nc = c + dc
      if (!inBounds(nr, nc)) continue
      if (!isWalkable(nr, nc)) continue

      const neighborKey = key(nr, nc)
      if (visited.has(neighborKey)) continue

      const weight = getWeight(nr, nc)
      const tentativeG = gScore.get(coordKey) + weight

      if (tentativeG < gScore.get(neighborKey)) {
        parent.set(neighborKey, [r, c])
        gScore.set(neighborKey, tentativeG)
        fScore.set(neighborKey, tentativeG + heuristic(nr, nc, end.row, end.col))
        pq.push({ fScore: fScore.get(neighborKey), coord: [nr, nc] })
      }
    }
  }

  return { visitedOrder, path: [] }
}
