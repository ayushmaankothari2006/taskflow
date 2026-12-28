import { useState } from 'react'
import { AddTaskForm } from '../../components/AddTaskForm'
import { Header } from '../../components/Header'
import { TaskList } from '../../components/TaskList'
import { useLocalStorage } from '../../hooks/useLocalStorage'
import type { Task, TaskFilter } from '../../types/task'

const STORAGE_KEY = 'taskflow.tasks'

const FILTER_OPTIONS: { value: TaskFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'done', label: 'Done' },
]

function createTaskId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

export function TaskBoard() {
  const [tasks, setTasks] = useLocalStorage<Task[]>(STORAGE_KEY, [])
  const [filter, setFilter] = useState<TaskFilter>('all')

  const openCount = tasks.filter((task) => !task.done).length

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'active') {
      return !task.done
    }
    if (filter === 'done') {
      return task.done
    }
    return true
  })

  function handleAddTask(title: string) {
    const newTask: Task = {
      id: createTaskId(),
      title,
      done: false,
    }
    setTasks((prev) => [...prev, newTask])
  }

  function handleToggleTask(id: string) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    )
  }

  function handleDeleteTask(id: string) {
    setTasks((prev) => prev.filter((task) => task.id !== id))
  }

  return (
    <section className="task-board" aria-label="TaskFlow board">
      <Header openCount={openCount} />

      <div className="board-body">
        <AddTaskForm onAdd={handleAddTask} />

        <div className="filter-bar" role="group" aria-label="Filter tasks">
          {FILTER_OPTIONS.map((option) => (
            <button
              key={option.value}
              type="button"
              className={`filter-button ${
                filter === option.value ? 'filter-button--active' : ''
              }`}
              aria-pressed={filter === option.value}
              onClick={() => setFilter(option.value)}
            >
              {option.label}
            </button>
          ))}
        </div>

        <TaskList
          tasks={filteredTasks}
          onToggle={handleToggleTask}
          onDelete={handleDeleteTask}
        />
      </div>
    </section>
  )
}
