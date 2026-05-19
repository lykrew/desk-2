import React, { useState } from 'react'
import { useDraggable } from '@dnd-kit/core'
import styles from './TaskCard.module.css'

function TaskCard({ 
  task, 
  columnId, 
  onMoveTask, 
  onDeleteTask, 
  onUpdateTitle,
  canMovePrev,
  canMoveNext,
  prevColumn,
  nextColumn
}) {
  const [isEditing, setIsEditing] = useState(false)
  const [editTitle, setEditTitle] = useState(task.title)

  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: task.id,
    data: {
      task,
      columnId
    }
  })

  const style = transform ? {
    transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
    opacity: isDragging ? 0.5 : 1,
  } : {}

  const handleDoubleClick = (e) => {
    e.stopPropagation()
    setIsEditing(true)
  }

  const handleSaveTitle = () => {
    if (editTitle.trim() && editTitle.length >= 3) {
      onUpdateTitle(task.id, columnId, editTitle.trim())
    }
    setIsEditing(false)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSaveTitle()
    }
    if (e.key === 'Escape') {
      setEditTitle(task.title)
      setIsEditing(false)
    }
  }

  const handleMovePrev = (e) => {
    e.stopPropagation()
    e.preventDefault()
    if (canMovePrev) {
      onMoveTask(task.id, columnId, prevColumn)
    }
  }

  const handleMoveNext = (e) => {
    e.stopPropagation()
    e.preventDefault()
    if (canMoveNext) {
      onMoveTask(task.id, columnId, nextColumn)
    }
  }

  const handleDelete = (e) => {
    e.stopPropagation()
    e.preventDefault()
    onDeleteTask(task.id, columnId)
  }

  return (
    <div 
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={`${styles.taskCard} ${isDragging ? styles.dragging : ''}`}
    >
      <div className={styles.taskContent}>
        {isEditing ? (
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            onBlur={handleSaveTitle}
            onKeyDown={handleKeyDown}
            className={styles.editInput}
            autoFocus
            onClick={(e) => e.stopPropagation()}
          />
        ) : (
          <h3 onDoubleClick={handleDoubleClick} className={styles.taskTitle}>
            {task.title}
          </h3>
        )}
        <p className={styles.taskDescription}>{task.description}</p>
      </div>
      
      <div className={styles.taskActions}>
        {canMovePrev && (
          <button
            onClick={handleMovePrev}
            className={`${styles.moveButton} ${styles.prevButton}`}
            title="Move back"
          >
            ← Назад
          </button>
        )}
        {canMoveNext && (
          <button
            onClick={handleMoveNext}
            className={`${styles.moveButton} ${styles.nextButton}`}
            title="Move forward"
          >
            Вперед →
          </button>
        )}
        <button
          onClick={handleDelete}
          className={styles.deleteButton}
          title="Delete task"
        >
          X
        </button>
      </div>
    </div>
  )
}

export default TaskCard