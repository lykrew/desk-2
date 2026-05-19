import React, { useState } from 'react'
import styles from './AddTaskForm.module.css'

function AddTaskForm({ onAdd, onClearAllTasks }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [errors, setErrors] = useState({})
  const [showConfirm, setShowConfirm] = useState(false)

  const validate = () => {
    const newErrors = {}
    if (!title.trim()) {
      newErrors.title = 'Task title is required'
    } else if (title.trim().length < 3) {
      newErrors.title = 'Текст должен быть не менее 3 символов'
    }
    return newErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = validate()
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }
    onAdd(title.trim(), description.trim())
    setTitle('')
    setDescription('')
    setErrors({})
  }

  const handleClearAll = () => {
    setShowConfirm(true)
  }

  const confirmClear = () => {
    onClearAllTasks()
    setShowConfirm(false)
  }

  const cancelClear = () => {
    setShowConfirm(false)
  }

  return (
    <div className={styles.formContainer}>
      <h3> Добавить новую задачу</h3>
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.inputGroup}>
          <input
            type="text"
            placeholder="Заголовок..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className={`${styles.input} ${errors.title ? styles.errorInput : ''}`}
          />
          {errors.title && <span className={styles.errorMessage}>{errors.title}</span>}
        </div>
        <div className={styles.inputGroup}>
          <textarea
            placeholder="Описание..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className={styles.textarea}
            rows="3"
          />
        </div>
        <button type="submit" className={styles.submitButton}>
          Добавить 
        </button>
      </form>

      <div className={styles.divider}></div>

      <div className={styles.clearSection}>
        <h4> Удаление задач</h4>
        <button 
          onClick={handleClearAll}
          className={styles.clearButton}
        >
          Удалить задачи
        </button>
      </div>

      {}
      {showConfirm && (
        <div className={styles.modalOverlay}>
          <div className={styles.modal}>
            <h3> Подтвержение удаления</h3>
            <p>Вы уверены что хотите удалить?</p>
            <div className={styles.modalButtons}>
              <button onClick={confirmClear} className={styles.confirmButton}>
                Да, удалить всё
              </button>
              <button onClick={cancelClear} className={styles.cancelButton}>
                Отменить
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default AddTaskForm