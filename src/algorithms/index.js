// Export all pathfinding algorithms
export { bfs } from './BFS.js'
export { dfs } from './DFS.js'
export { dijkstra } from './Dijkstra.js'
export { astar } from './AStar.js'

// Algorithm metadata for UI
export const algorithms = [
  {
    name: 'BFS',
    displayName: 'Breadth-First Search',
    description: 'Guarantees shortest path in unweighted graphs',
    timeComplexity: 'O(V + E)',
    spaceComplexity: 'O(V)',
    bestFor: 'Unweighted shortest path'
  },
  {
    name: 'DFS',
    displayName: 'Depth-First Search',
    description: 'Memory efficient exploration',
    timeComplexity: 'O(V + E)',
    spaceComplexity: 'O(V)',
    bestFor: 'Exploration, memory efficiency'
  },
  {
    name: 'Dijkstra',
    displayName: "Dijkstra's Algorithm",
    description: 'Shortest path in weighted graphs',
    timeComplexity: 'O((V + E) log V)',
    spaceComplexity: 'O(V)',
    bestFor: 'Weighted shortest path'
  },
  {
    name: 'AStar',
    displayName: 'A* Algorithm',
    description: 'Heuristic-guided optimal pathfinding',
    timeComplexity: 'O(b^d) worst, O(E) with good heuristic',
    spaceComplexity: 'O(V)',
    bestFor: 'Optimal pathfinding with guidance'
  }
]
