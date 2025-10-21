# Maze Visualizer - Pure JavaScript Implementation

A maze pathfinding visualizer built with React and pure JavaScript algorithms, running entirely in the browser.

## 🏗️ Project Structure

```
maze-visualizer/
├── src/                   # React frontend
│   ├── algorithms/       # JavaScript pathfinding algorithms
│   │   ├── BFS.js        # Breadth-First Search
│   │   ├── DFS.js        # Depth-First Search
│   │   ├── Dijkstra.js   # Dijkstra's Algorithm
│   │   ├── AStar.js      # A* Algorithm
│   │   └── index.js      # Algorithm exports
│   └── components/        # React components
├── package.json          # Dependencies
└── README.md
```

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

### 3. Open in Browser
Navigate to `http://localhost:5173` (or the port shown in terminal)

## 🔧 Available Scripts

- `npm run dev` - Start React development server
- `npm run build` - Build React app for production
- `npm run preview` - Preview production build

## 🧠 Algorithms Available

All algorithms are implemented in pure JavaScript and run in the browser:

### **BFS** - Breadth-First Search
- **Time Complexity**: O(V + E)
- **Use Case**: Guarantees shortest path in unweighted graphs
- **Implementation**: Uses queue for level-by-level exploration

### **DFS** - Depth-First Search
- **Time Complexity**: O(V + E)
- **Use Case**: Memory efficient exploration
- **Implementation**: Uses stack for deep exploration first

### **Dijkstra's Algorithm**
- **Time Complexity**: O((V + E) log V)
- **Use Case**: Shortest path in weighted graphs
- **Implementation**: Uses priority queue with distance-based ordering

### **A* Algorithm**
- **Time Complexity**: O(b^d) worst case, O(E) with good heuristic
- **Use Case**: Optimal pathfinding with Manhattan distance heuristic
- **Implementation**: Uses f-score (g-score + heuristic) for guidance

## 📊 Grid Format

- `0` = Empty cell (walkable)
- `1` = Wall (impassable)
- Start and end coordinates are specified as `[row, col]` arrays

## ⚖️ Weighted Cells

You can assign weights to any cell interactively:

- **Add a weighted cell:** Hold **Shift + Click** on a cell to increase its weight (from 1 → 9)
- **Cycle through weights:** Each Shift + Click increments the cell’s weight value
- **Remove weight:** Keep clicking until it cycles back to `0` (normal)
- **Usage:** Weighted cells affect Dijkstra’s and A* algorithms, influencing their pathfinding cost

Weighted cells simulate **terrain difficulty** — the higher the weight, the more costly it is for the algorithm to traverse that path.


## 🔄 Algorithm Usage

```javascript
import { bfs, dfs, dijkstra, astar } from './src/algorithms/index.js'

const grid = [
  [0, 1, 0],
  [1, 0, 1],
  [0, 1, 0]
]

const start = [0, 0]
const end = [2, 2]

// Run any algorithm
const result = bfs(grid, start, end)
// Returns: { found: boolean, path: Array<[number, number]>, visitedOrder: Array<[number, number]> }
```

## 🎯 Features

- **Pure JavaScript**: No external dependencies for algorithms
- **Browser Native**: Runs entirely in the browser
- **Real-time Visualization**: See algorithms in action
- **Multiple Algorithms**: Compare different pathfinding strategies
- **Responsive Design**: Works on desktop and mobile
- **Modern React**: Built with React 18 and Vite

## 🛠️ Development

### Adding New Algorithms
1. Create a new file in `src/algorithms/`
2. Export a function that takes `(grid, start, end)` and returns the standard format
3. Add to `src/algorithms/index.js` exports
4. Update the algorithms metadata array

### Customizing Grid
The grid system is flexible and can be extended to support:
- Different cell types
- Weighted cells
- Dynamic obstacles
- Multiple start/end points

## 📈 Performance

While JavaScript implementations may be slower than C++ equivalents, they provide:
- **Zero compilation**: Instant updates during development
- **Cross-platform**: Works on any device with a browser
- **Easy debugging**: Use browser dev tools
- **No server required**: Pure client-side execution

## 🐛 Troubleshooting

### Port Already in Use
Change the port in `vite.config.js` or kill the process using the port.

### Algorithm Not Working
Check that:
- Grid coordinates are valid
- Start and end positions are walkable

- Grid is properly formatted as 2D array

## 🚀 Deployment

Build for production:
```bash
npm run build
```

The built files will be in the `dist/` directory and can be deployed to any static hosting service.
