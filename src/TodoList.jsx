import { useState } from 'react'
import './TodoList.css'

function TodoList() {
  const [todos, setTodos] = useState([])
  const [input, setInput] = useState('')

  const add = () => {
    const trimmed = input.trim()
    if (!trimmed) return
    setTodos((prev) => [...prev, { id: Date.now(), text: trimmed, done: false }])
    setInput('')
  }

  const toggle = (id) =>
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    )

  const remove = (id) =>
    setTodos((prev) => prev.filter((t) => t.id !== id))

  const handleKey = (e) => {
    if (e.key === 'Enter') add()
  }

  const remaining = todos.filter((t) => !t.done).length

  return (
    <div className="todo-container">
      <h2>Todo List</h2>

      <div className="todo-input-row">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKey}
          placeholder="Add a task..."
          aria-label="New task"
        />
        <button onClick={add}>Add</button>
      </div>

      {todos.length === 0 ? (
        <p className="todo-empty">No tasks yet.</p>
      ) : (
        <>
          <ul className="todo-list">
            {todos.map((todo) => (
              <li key={todo.id} className={todo.done ? 'done' : ''}>
                <input
                  type="checkbox"
                  checked={todo.done}
                  onChange={() => toggle(todo.id)}
                  aria-label={`Mark "${todo.text}" as ${todo.done ? 'incomplete' : 'complete'}`}
                />
                <span>{todo.text}</span>
                <button
                  className="delete-btn"
                  onClick={() => remove(todo.id)}
                  aria-label={`Delete "${todo.text}"`}
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
          <p className="todo-status">
            {remaining} of {todos.length} remaining
          </p>
        </>
      )}
    </div>
  )
}

export default TodoList
