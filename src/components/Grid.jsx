import React, { useState, useCallback } from 'react'
import Cell from './Cell.jsx'

export default function Grid({ grid, onToggleWall, onSetPoint, onSetWeight }) {
  const [isMousePressed, setIsMousePressed] = useState(false)
  const [isDrawing, setIsDrawing] = useState(false)
  const [drawMode, setDrawMode] = useState('wall') // 'wall', 'start', 'end', 'weight'

  const handleMouseDown = useCallback((rIdx, cIdx, event) => {
    if (event.button === 0) { // Left click
      setIsMousePressed(true)
      setIsDrawing(true)
      
      if (event.shiftKey) {
        setDrawMode('weight')
        onSetWeight(rIdx, cIdx)
      } else {
        setDrawMode('wall')
        onToggleWall(rIdx, cIdx)
      }
    }
  }, [onToggleWall, onSetWeight])

  const handleMouseEnter = useCallback((rIdx, cIdx) => {
    if (isMousePressed && isDrawing) {
      if (drawMode === 'wall') {
        onToggleWall(rIdx, cIdx)
      } else if (drawMode === 'weight') {
        onSetWeight(rIdx, cIdx)
      }
    }
  }, [isMousePressed, isDrawing, drawMode, onToggleWall, onSetWeight])

  const handleMouseUp = useCallback(() => {
    setIsMousePressed(false)
    setIsDrawing(false)
    setDrawMode('wall')
  }, [])

  const handleRightClick = useCallback((rIdx, cIdx) => {
    onSetPoint(rIdx, cIdx)
  }, [onSetPoint])

  return (
    <div 
      className="inline-grid bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-4 border border-gray-100 dark:border-gray-700 transition-all duration-300" 
      style={{ gridTemplateColumns: `repeat(${grid[0]?.length || 0}, minmax(1.5rem, 2rem))` }}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      {grid.map((row, rIdx) => (
        <React.Fragment key={rIdx}>
          {row.map((cell, cIdx) => (
            <Cell
              key={`${rIdx}-${cIdx}`}
              cell={cell}
              onMouseDown={(event) => handleMouseDown(rIdx, cIdx, event)}
              onMouseEnter={() => handleMouseEnter(rIdx, cIdx)}
              onRightClick={() => handleRightClick(rIdx, cIdx)}
            />
          ))}
        </React.Fragment>
      ))}
    </div>
  )
}


