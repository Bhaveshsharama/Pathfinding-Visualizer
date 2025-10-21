import React, { useCallback, useMemo, useState, useEffect, useRef } from 'react'
import { Compass } from 'lucide-react'
import Grid from './components/Grid.jsx'
import { bfs } from './algorithms/BFS.js'
import { dfs } from './algorithms/DFS.js'
import { dijkstra } from './algorithms/Dijkstra.js'
import { astar } from './algorithms/AStar.js'

const DEFAULT_ROWS = 20
const DEFAULT_COLS = 20

function createInitialGrid(rows, cols) {
  const grid = []
  for (let r = 0; r < rows; r++) {
    const row = []
    for (let c = 0; c < cols; c++) {
      row.push({ row: r, col: c, type: 'empty', weight: 1 })
    }
    grid.push(row)
  }
  return grid
}

function cloneGrid(grid) {
  return grid.map(row => row.map(cell => ({ ...cell })))
}

export default function App() {
  const [rows, setRows] = useState(DEFAULT_ROWS)
  const [cols, setCols] = useState(DEFAULT_COLS)
  const [grid, setGrid] = useState(() => createInitialGrid(DEFAULT_ROWS, DEFAULT_COLS))
  const [start, setStart] = useState(null)
  const [end, setEnd] = useState(null)
  const [isAnimating, setIsAnimating] = useState(false)
  const [algorithm, setAlgorithm] = useState('BFS')
  const [speed, setSpeed] = useState('Medium')
  const [totalCost, setTotalCost] = useState(0)
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('maze-dark-mode')
    return saved ? JSON.parse(saved) : false
  })

  const gridRef = useRef(grid)

  const speedDelay = useMemo(() => {
    switch (speed) {
      case 'Slow': return { visit: 60, path: 90 }
      case 'Fast': return { visit: 10, path: 20 }
      default: return { visit: 25, path: 35 }
    }
  }, [speed])

  const toggleDarkMode = useCallback(() => {
    const newDarkMode = !isDarkMode
    setIsDarkMode(newDarkMode)
    localStorage.setItem('maze-dark-mode', JSON.stringify(newDarkMode))
  }, [isDarkMode])

  useEffect(() => {
    if (isDarkMode) document.documentElement.classList.add('dark')
    else document.documentElement.classList.remove('dark')
  }, [isDarkMode])

  useEffect(() => {
    gridRef.current = grid
  }, [grid])

  const reset = useCallback(() => {
    setGrid(createInitialGrid(rows, cols))
    setStart(null)
    setEnd(null)
    setTotalCost(0)
  }, [rows, cols])

  const handleToggleWall = useCallback((r, c) => {
    if (isAnimating) return
    setGrid(prev => {
      const next = cloneGrid(prev)
      const current = next[r][c]
      if (current.type === 'start' || current.type === 'end') return prev
      next[r][c].type = current.type === 'wall' ? 'empty' : 'wall'
      return next
    })
  }, [isAnimating])

  const handleSetPoint = useCallback((r, c) => {
    if (isAnimating) return
    setGrid(prev => {
      const next = cloneGrid(prev)
      const current = next[r][c]
      if (current.type === 'wall') return prev
      if (!start) {
        next[r][c].type = 'start'
        setStart({ row: r, col: c })
      } else if (!end) {
        if (r === start.row && c === start.col) return prev
        next[r][c].type = 'end'
        setEnd({ row: r, col: c })
      } else {
        next[start.row][start.col].type = 'empty'
        next[r][c].type = 'start'
        setStart({ row: r, col: c })
      }
      return next
    })
  }, [start, end, isAnimating])

  const handleSetWeight = useCallback((r, c) => {
    if (isAnimating) return
    setGrid(prev => {
      const next = cloneGrid(prev)
      const cell = next[r][c]
      if (cell.type === 'wall' || cell.type === 'start' || cell.type === 'end') return prev
      const newWeight = cell.weight >= 9 ? 1 : cell.weight + 1
      next[r][c].weight = newWeight
      return next
    })
  }, [isAnimating])

  const clearVisitedAndPath = useCallback(() => {
    setGrid(prev => prev.map(row => row.map(cell => {
      if (cell.type === 'visited' || cell.type === 'path') return { ...cell, type: 'empty' }
      return cell
    })))
  }, [])

  const findPath = useCallback(async () => {
    if (!start || !end || isAnimating) return
    setIsAnimating(true)
    setTotalCost(0)
    clearVisitedAndPath()

    try {
      const snapshot = cloneGrid(gridRef.current)
      let result

      if (algorithm === 'BFS') result = bfs(snapshot, start, end)
      else if (algorithm === 'DFS') result = dfs(snapshot, start, end)
      else if (algorithm === 'Dijkstra') result = dijkstra(snapshot, start, end)
      else if (algorithm === 'A*') result = astar(snapshot, start, end)

      const { visitedOrder, path } = result || { visitedOrder: [], path: [] }

      for (let i = 0; i < visitedOrder.length; i++) {
        const { row, col } = visitedOrder[i]
        await new Promise(resolve => setTimeout(resolve, speedDelay.visit))
        setGrid(prev => {
          const next = cloneGrid(prev)
          const cell = next[row][col]
          if (cell.type === 'empty') next[row][col].type = 'visited'
          return next
        })
      }

      for (let i = 0; i < path.length; i++) {
        const { row, col } = path[i]
        await new Promise(resolve => setTimeout(resolve, speedDelay.path))
        setGrid(prev => {
          const next = cloneGrid(prev)
          const cell = next[row][col]
          if (cell.type === 'visited' || cell.type === 'empty') next[row][col].type = 'path'
          return next
        })
      }

      const total = path.reduce((sum, cell) => sum + snapshot[cell.row][cell.col].weight, 0)
      setTotalCost(total)

    } catch (error) {
      console.error('Error during pathfinding:', error)
    } finally {
      setIsAnimating(false)
    }
  }, [start, end, clearVisitedAndPath, isAnimating, algorithm, speedDelay])

  const handleResize = useCallback(() => {
    if (isAnimating) return
    setGrid(createInitialGrid(rows, cols))
    setStart(null)
    setEnd(null)
    setTotalCost(0)
  }, [rows, cols, isAnimating])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-200 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex flex-col items-center justify-center p-4 transition-all duration-300">
      <div className="glass-card rounded-3xl p-8 max-w-6xl w-full dark:bg-gray-800/25 dark:border-gray-700/50 shadow-2xl dark:shadow-black/50">

        {/* Header */}
        <div className="text-center mb-8 relative">
          <button
            onClick={toggleDarkMode}
            className="absolute top-0 right-0 p-3 rounded-full bg-white/50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-600 hover:scale-105 transition-all duration-200 shadow-md"
          >
            {isDarkMode ? <span className="text-2xl">☀️</span> : <span className="text-2xl">🌙</span>}
          </button>
          <div className="flex items-center justify-center gap-3 mb-2">
            <Compass className="w-10 h-10 text-purple-600 dark:text-purple-400 animate-spin-slow" />
            <h1 className="gradient-text text-4xl md:text-5xl font-bold">Maze Path Visualizer</h1>
          </div>
          <p className="text-gray-600 dark:text-gray-300 text-lg">Interactive Pathfinding Algorithms</p>
        </div>

        {/* Top Toolbar */}
<div className="flex flex-wrap items-center justify-center gap-3 mb-4">
  <div className="flex items-center gap-2 bg-white/50 dark:bg-gray-700/50 rounded-xl px-4 py-2 border border-gray-300 dark:border-gray-600">
    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Algorithm</label>
    <select
      value={algorithm}
      onChange={e => setAlgorithm(e.target.value)}
      className="px-3 py-1.5 rounded-md bg-white dark:bg-gray-800 dark:text-white border border-gray-300 dark:border-gray-600"
    >
      <option value="BFS">BFS</option>
      <option value="DFS">DFS</option>
      <option value="Dijkstra">Dijkstra</option>
      <option value="A*">A*</option>
    </select>
  </div>

  <div className="flex items-center gap-2 bg-white/50 dark:bg-gray-700/50 rounded-xl px-4 py-2 border border-gray-300 dark:border-gray-600">
    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Speed</label>
    <select
      value={speed}
      onChange={e => setSpeed(e.target.value)}
      className="px-3 py-1.5 rounded-md bg-white dark:bg-gray-800 dark:text-white border border-gray-300 dark:border-gray-600"
    >
      <option value="Slow">🐢 Slow</option>
      <option value="Medium">⚡ Medium</option>
      <option value="Fast">🚀 Fast</option>
    </select>
  </div>

  {/* Updated Buttons */}
  <button
    className="px-6 py-3 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-xl shadow-md hover:scale-105 hover:shadow-rose-300/50 transition-all duration-300 font-medium"
    onClick={findPath}
    disabled={isAnimating || !start || !end}
  >
    🚀 Find Path
  </button>

  <button
    className="px-6 py-3 bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-600 text-white rounded-xl shadow-lg hover:scale-105 hover:shadow-rose-300/50 transition-all duration-300 font-medium"
    onClick={reset}
    disabled={isAnimating}
  >
    🔄 Reset
  </button>
</div>



        {/* Size Controls */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="flex items-center gap-2 bg-white/50 dark:bg-gray-700/50 rounded-xl px-4 py-2 border border-gray-300 dark:border-gray-600">
            <label className="text-sm text-gray-700 dark:text-gray-300">Size</label>
            <input type="number" value={rows} onChange={e => setRows(+e.target.value)} className="w-16 px-2 py-1 border rounded-md dark:bg-gray-800 dark:text-white border-gray-300 dark:border-gray-600" />
            <span className="text-gray-600 dark:text-gray-300">×</span>
            <input type="number" value={cols} onChange={e => setCols(+e.target.value)} className="w-16 px-2 py-1 border rounded-md dark:bg-gray-800 dark:text-white border-gray-300 dark:border-gray-600" />
            <button onClick={handleResize} className="px-4 py-1.5 bg-green-600 text-white font-medium rounded-lg hover:scale-105 transition-all duration-300">Apply</button>
          </div>
        </div>

        {/* Grid */}
        <div className="flex justify-center mb-4">
          <Grid grid={grid} onToggleWall={handleToggleWall} onSetPoint={handleSetPoint} onSetWeight={handleSetWeight} start={start} end={end} />
        </div>

        {/* Total Cost Display - More Attractive */}
        <div className="text-center mb-10 animate-fade-in">
          <p className="text-[1.4rem] font-bold bg-gradient-to-r from-yellow-300 via-pink-400 to-purple-500 bg-clip-text text-transparent drop-shadow-lg animate-pulse">
             Total Path Cost: <span className="text-white dark:text-yellow-100 font-semibold">{totalCost}</span> 
          </p>
        </div>

        {/* Legend */}
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-4 mb-6">
          <Legend color="bg-white border-gray-200 dark:bg-gray-800" label="Empty" />
          <Legend color="bg-gray-700 dark:bg-gray-600" label="Wall" />
          <Legend color="bg-green-500" label="Start" />
          <Legend color="bg-red-500" label="End" />
          <Legend color="bg-blue-400" label="Visited" />
          <Legend color="bg-yellow-400" label="Path" />
        </div>

        {/* Animated Footer Instructions */}
        <div className="mt-10 text-center text-sm text-gray-700 dark:text-gray-300 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 via-pink-500/20 to-blue-500/20 blur-2xl animate-pulse-slow rounded-2xl"></div>
          
          <div className="relative bg-white/30 dark:bg-gray-800/40 backdrop-blur-md border border-gray-300 dark:border-gray-700 rounded-2xl p-4 shadow-lg panel-shadow">
            <p className="font-medium mb-1 text-purple-700 dark:text-purple-300">
              🧭 How to Use the Maze Visualizer
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-gray-700 dark:text-gray-200 mt-2">
              <p>🎨 <span className="font-medium">Left Click:</span> Draw or remove walls</p>
              <p>🎯 <span className="font-medium">Right Click:</span> Set Start & End points</p>
              <p>⚖️ <span className="font-medium">Shift + Click:</span> Add weight (1-9)</p>
            </div>
          </div>
        </div>
        
        {/* Footer inside main panel */}
        <div className="mt-8 text-center pt-6 border-t border-gray-200/30 dark:border-gray-700/30">
          <p className="text-sm font-medium bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 bg-clip-text text-transparent footer-glow">
            Built by Bhavesh
          </p>
        </div>
      </div>
    </div>
  )
}

function Legend({ color, label }) {
  return (
    <div className="flex items-center gap-3 bg-white/40 dark:bg-gray-700/40 rounded-lg px-3 py-2 backdrop-blur-sm border border-gray-200 dark:border-gray-600">
      <span className={`inline-block w-5 h-5 border-2 rounded-md ${color}`} />
      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{label}</span>
    </div>
  )
}
