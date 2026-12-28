import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'

interface AddTaskFormProps {
  onAdd: (title: string) => void
}

export function AddTaskForm({ onAdd }: AddTaskFormProps) {
  const [title, setTitle] = useState('')

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    setTitle(event.target.value)
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmed = title.trim()
    if (!trimmed) {
      return
    }
    onAdd(trimmed)
    setTitle('')
  }

  return (
    <form className="add-task-form" onSubmit={handleSubmit}>
      <label className="sr-only" htmlFor="new-task-input">
        New task title
      </label>
      <input
        id="new-task-input"
        className="task-input"
        type="text"
        placeholder="Add a new task..."
        value={title}
        onChange={handleChange}
      />
      <button className="add-button" type="submit">
        Add Task
      </button>
    </form>
  )
}
