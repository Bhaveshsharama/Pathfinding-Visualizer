import React from 'react'

const colorByType = {
  empty: 'bg-white hover:bg-gray-50 border-gray-200 hover:border-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 dark:border-gray-600 dark:hover:border-gray-500',
  wall: 'bg-gray-700 hover:bg-gray-800 border-gray-600 wall-fade-in dark:bg-gray-600 dark:hover:bg-gray-700 dark:border-gray-500',
  start: 'bg-green-500 hover:bg-green-600 border-green-400 glow-pulse dark:bg-green-600 dark:hover:bg-green-700 dark:border-green-500',
  end: 'bg-red-500 hover:bg-red-600 border-red-400 glow-pulse-red dark:bg-red-600 dark:hover:bg-red-700 dark:border-red-500',
  visited: 'bg-blue-400 hover:bg-blue-500 border-blue-300 dark:bg-blue-500 dark:hover:bg-blue-600 dark:border-blue-400',
  path: 'bg-yellow-400 hover:bg-yellow-500 border-yellow-300 dark:bg-yellow-500 dark:hover:bg-yellow-600 dark:border-yellow-400',
}

const getWeightColor = (weight) => {
  if (weight === 1) return 'text-gray-600 dark:text-gray-300'
  if (weight <= 3) return 'text-orange-600 dark:text-orange-400'
  if (weight <= 6) return 'text-red-600 dark:text-red-400'
  return 'text-red-800 dark:text-red-300'
}

const getWeightBackground = (weight, cellType) => {
  if (cellType !== 'empty' && cellType !== 'visited' && cellType !== 'path') return ''
  
  if (weight === 1) return ''
  if (weight <= 3) return 'bg-orange-50 dark:bg-orange-900/20'
  if (weight <= 6) return 'bg-red-50 dark:bg-red-900/20'
  return 'bg-red-100 dark:bg-red-900/30'
}

export default function Cell({ cell, onMouseDown, onMouseEnter, onRightClick }) {
  const color = colorByType[cell.type] || 'bg-white hover:bg-gray-50 border-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 dark:border-gray-600'
  const weightColor = getWeightColor(cell.weight)
  const weightBackground = getWeightBackground(cell.weight, cell.type)
  
  return (
    <button
      className={`w-6 h-6 sm:w-8 sm:h-8 md:w-9 md:h-9 rounded-md border-2 ${color} ${weightBackground} cell-hover transition-all duration-200 ease-in-out select-none shadow-sm hover:shadow-md relative`}
      onMouseDown={onMouseDown}
      onMouseEnter={onMouseEnter}
      onContextMenu={(e) => {
        e.preventDefault()
        onRightClick?.()
      }}
      aria-label={`row ${cell.row} col ${cell.col} - ${cell.type}${cell.weight > 1 ? ` weight ${cell.weight}` : ''}`}
      style={{ userSelect: 'none' }}
    >
      {/* Display weight number for cells with weight > 1 */}
      {cell.weight > 1 && cell.type !== 'wall' && cell.type !== 'start' && cell.type !== 'end' && (
        <span className={`absolute inset-0 flex items-center justify-center text-xs font-bold ${weightColor} pointer-events-none`}>
          {cell.weight}
        </span>
      )}
    </button>
  )
}


