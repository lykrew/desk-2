import React, { useState } from 'react'
import styles from './AddTaskForm.module.css'

function AddTaskForm({ onAdd }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [errors, setErrors] = useState({})

  const validate = () => {
    const newErrors = {}
    if (!title.trim()) {
      newErrors.title = 'Название задачи обязательно'
    } else if (title.trim().length < 3) {
      newErrors.title = 'Название должно содержать минимум 3 символа'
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

  return (
    <div className={styles.formContainer}>
      <h3> Создать новую задачу</h3>
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.inputGroup}>
          <input
            type="text"
            placeholder="Название задачи..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className={`${styles.input} ${errors.title ? styles.errorInput : ''}`}
          />
          {errors.title && <span className={styles.errorMessage}>{errors.title}</span>}
        </div>
        <div className={styles.inputGroup}>
          <textarea
            placeholder="Краткое описание..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className={styles.textarea}
            rows="3"
          />
        </div>
        <button type="submit" className={styles.submitButton}>
          Добавить задачу в Backlog
        </button>
      </form>
    </div>
  )
}

export default AddTaskForm