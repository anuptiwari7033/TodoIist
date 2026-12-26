import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'

const STORAGE_KEY = 'todos'

const loadTodos = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

const buttonClass = 'bg-blue-900 text-white px-3 py-1 rounded-md hover:bg-blue-700'

function App() {
  const [text, setText] = useState('')
  const [todos, setTodos] = useState(loadTodos)
  const [editingId, setEditingId] = useState(null)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
  }, [todos])

  const handleSubmit = (e) => {
    e.preventDefault()
    const title = text.trim()
    if (!title) return

    if (editingId) {
      setTodos(todos.map((t) => (t.id === editingId ? { ...t, title } : t)))
      setEditingId(null)
    } else {
      setTodos([...todos, { id: crypto.randomUUID(), title, done: false }])
    }
    setText('')
  }

  const toggle = (id) =>
    setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))

  const startEdit = (todo) => {
    setEditingId(todo.id)
    setText(todo.title)
  }

  const remove = (id) => {
    setTodos(todos.filter((t) => t.id !== id))
    if (editingId === id) {
      setEditingId(null)
      setText('')
    }
  }

  return (
    <>
      <Navbar />
      <main className="max-w-2xl mx-auto my-6 bg-teal-100 p-5 rounded-xl">
        <form onSubmit={handleSubmit}>
          <label htmlFor="todo" className="block text-lg font-bold mb-2">
            {editingId ? 'Edit task' : 'Add a task'}
          </label>
          <div className="flex gap-3">
            <input
              id="todo"
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="flex-1 bg-white rounded-md px-3 py-1"
            />
            <button type="submit" className={buttonClass}>
              {editingId ? 'Save' : 'Add'}
            </button>
          </div>
        </form>

        <h1 className="text-xl font-bold mt-6 mb-2">Your tasks</h1>
        {todos.length === 0 && <p>No tasks yet.</p>}
        <ul className="space-y-3">
          {todos.map((todo) => (
            <li key={todo.id} className="flex items-center gap-3 bg-slate-50 rounded-lg p-3">
              <input
                type="checkbox"
                checked={todo.done}
                onChange={() => toggle(todo.id)}
                aria-label={`Mark "${todo.title}" as done`}
              />
              <span className={`flex-1 break-words min-w-0 ${todo.done ? 'line-through text-slate-500' : ''}`}>
                {todo.title}
              </span>
              <button type="button" onClick={() => startEdit(todo)} className={buttonClass}>Edit</button>
              <button type="button" onClick={() => remove(todo.id)} className={buttonClass}>Delete</button>
            </li>
          ))}
        </ul>
      </main>
    </>
  )
}

export default App
