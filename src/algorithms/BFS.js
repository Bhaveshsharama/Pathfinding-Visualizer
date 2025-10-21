//bfs
// Breadth-First Search to find shortest path in a grid maze
// Time Complexity: O(V + E) where V is vertices and E is edges
// Grid format: 2D array of cells with { row, col, type, weight }
// start/end: { row, col } objects
// Note: BFS doesn't use weights for pathfinding, but we include weight support for consistency

export function bfs(grid, start, end) {
  const numRows = grid.length
  const numCols = grid[0]?.length ?? 0
  
  const inBounds = (r, c) => r >= 0 && r < numRows && c >= 0 && c < numCols
  const isWalkable = (r, c) => grid[r][c].type !== 'wall'
  
  if (!start || !end || !inBounds(start.row, start.col) || !inBounds(end.row, end.col)) {
    return { visitedOrder: [], path: [] }
  }

  const queue = []
  const visited = new Set()
  const parent = new Map()
  const key = (r, c) => `${r},${c}`

  queue.push([start.row, start.col])
  visited.add(key(start.row, start.col))

  const visitedOrder = []

  const directions = [
    [1, 0], [-1, 0], [0, 1], [0, -1]
  ]

  while (queue.length) {
    const [r, c] = queue.shift()
    
    // Add to visited order (excluding start and end)
    if (!(r === start.row && c === start.col) && !(r === end.row && c === end.col)) {
      visitedOrder.push({ row: r, col: c })
    }

    if (r === end.row && c === end.col) {
      // Reconstruct path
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

    for (const [dr, dc] of directions) {
      const nr = r + dr
      const nc = c + dc
      if (!inBounds(nr, nc)) continue
      if (!isWalkable(nr, nc)) continue
      const k = key(nr, nc)
      if (visited.has(k)) continue
      visited.add(k)
      parent.set(k, [r, c])
      queue.push([nr, nc])
    }
  }

  return { visitedOrder, path: [] }
}


