import React from 'react'
import { DndContext, closestCorners } from '@dnd-kit/core'
import Column from './Column'
import styles from './Board.module.css'

function Board({ columns, tasks, getFilteredTasks, onMoveTask, onDeleteTask, onUpdateTaskTitle }) {
  
  const getNextColumn = (currentColumnId) => {
    const currentIndex = columns.findIndex(col => col.id === currentColumnId)
    if (currentIndex < columns.length - 1) {
      return columns[currentIndex + 1].id
    }
    return null
  }

  const getPrevColumn = (currentColumnId) => {
    const currentIndex = columns.findIndex(col => col.id === currentColumnId)
    if (currentIndex > 0) {
      return columns[currentIndex - 1].id
    }
    return null
  }

  const handleDragEnd = (event) => {
    const { active, over } = event
    
    if (!over) return
    
    const taskId = active.id
    
    let targetColumnId = over.id
    if (!columns.find(col => col.id === over.id)) {
      for (const col of columns) {
        if (getFilteredTasks(col.id).some(task => task.id === over.id)) {
          targetColumnId = col.id
          break
        }
      }
    }
    
    let sourceColumnId = null
    for (const col of columns) {
      if (getFilteredTasks(col.id).some(task => task.id === taskId)) {
        sourceColumnId = col.id
        break
      }
    }
    
    if (sourceColumnId && targetColumnId && sourceColumnId !== targetColumnId) {
      onMoveTask(taskId, sourceColumnId, targetColumnId)
    }
  }

  return (
    <DndContext 
      collisionDetection={closestCorners}
      onDragEnd={handleDragEnd}
    >
      <div className={styles.board}>
        {columns.map(column => (
          <Column
            key={column.id}
            column={column}
            tasks={getFilteredTasks(column.id)}
            onMoveTask={onMoveTask}
            onDeleteTask={onDeleteTask}
            onUpdateTaskTitle={onUpdateTaskTitle}
            getNextColumn={getNextColumn}
            getPrevColumn={getPrevColumn}
          />
        ))}
      </div>
    </DndContext>
  )
}

export default Board