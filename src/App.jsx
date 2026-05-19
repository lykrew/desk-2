import React, { useState, useEffect } from 'react'
import Board from './components/Board'
import AddTaskForm from './components/AddTaskForm'
import styles from './App.module.css'

const INITIAL_COLUMNS = [
  { id: 'backlog', title: 'Backlog', order: 0 },
  { id: 'ready', title: 'Ready', order: 1 },
  { id: 'inProgress', title: 'In Progress', order: 2 },
  { id: 'finished', title: 'Finished', order: 3 }
]

const INITIAL_TASKS = {
  backlog: [
    { id: '1', title: 'Learn React', description: 'Read documentation and build a project' },
    { id: '2', title: 'Setup project', description: 'Create Vite project' }
  ],
  ready: [],
  inProgress: [],
  finished: []
}

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('kanban-tasks')
    return saved ? JSON.parse(saved) : INITIAL_TASKS
  })

  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    localStorage.setItem('kanban-tasks', JSON.stringify(tasks))
  }, [tasks])

  const addTask = (title, description) => {
    const newTask = {
      id: Date.now().toString(),
      title,
      description
    }
    setTasks(prev => ({
      ...prev,
      backlog: [newTask, ...prev.backlog]
    }))
  }

  const clearAllTasks = () => {
    setTasks({
      backlog: [],
      ready: [],
      inProgress: [],
      finished: []
    })
  }

  const moveTask = (taskId, fromColumn, toColumn) => {
    if (fromColumn === toColumn) return

    const task = tasks[fromColumn].find(t => t.id === taskId)
    if (!task) return

    setTasks(prev => ({
      ...prev,
      [fromColumn]: prev[fromColumn].filter(t => t.id !== taskId),
      [toColumn]: [...prev[toColumn], task]
    }))
  }

  const deleteTask = (taskId, columnId) => {
    setTasks(prev => ({
      ...prev,
      [columnId]: prev[columnId].filter(t => t.id !== taskId)
    }))
  }

  const updateTaskTitle = (taskId, columnId, newTitle) => {
    setTasks(prev => ({
      ...prev,
      [columnId]: prev[columnId].map(task =>
        task.id === taskId ? { ...task, title: newTitle } : task
      )
    }))
  }

  const getFilteredTasks = (columnId) => {
    if (!searchQuery.trim()) return tasks[columnId]
    
    const query = searchQuery.toLowerCase()
    return tasks[columnId].filter(task =>
      task.title.toLowerCase().includes(query) ||
      task.description.toLowerCase().includes(query)
    )
  }

  const columns = [...INITIAL_COLUMNS].sort((a, b) => a.order - b.order)

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <h1> Kanban Task Board</h1>
        <div className={styles.searchContainer}>
          <input
            type="text"
            placeholder=" Поиск задач..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={styles.searchInput}
          />
        </div>
      </header>

      <div className={styles.sidebar}>
        <AddTaskForm 
          onAdd={addTask} 
          onClearAllTasks={clearAllTasks}
        />
      </div>

      <Board
        columns={columns}
        tasks={tasks}
        getFilteredTasks={getFilteredTasks}
        onMoveTask={moveTask}
        onDeleteTask={deleteTask}
        onUpdateTaskTitle={updateTaskTitle}
      />
    </div>
  )
}

export default App