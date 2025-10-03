import { useState, useEffect } from 'react'
import Modal from './Modal.jsx'

export default function TodoList({ selectedDate }) {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos')
    return saved ? JSON.parse(saved) : {}
  })
  const [modalOpen, setModalOpen] = useState(false)
  const [modalValue, setModalValue] = useState('')
  const [editingIndex, setEditingIndex] = useState(null)

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  const addTodo = () => {
    setEditingIndex(null)
    setModalValue('')
    setModalOpen(true)
  }

  const editTodo = (index) => {
    setEditingIndex(index)
    const date = selectedDate || 'general'
    setModalValue(todos[date][index].text)
    setModalOpen(true)
  }

  const saveTodo = () => {
    const date = selectedDate || 'general'
    const newTodos = { ...todos }
    if (!newTodos[date]) newTodos[date] = []
    if (editingIndex === null) {
      newTodos[date].push({ text: modalValue })
    } else {
      newTodos[date][editingIndex].text = modalValue
    }
    setTodos(newTodos)
    setModalOpen(false)
  }

  const deleteTodo = (index) => {
    const date = selectedDate || 'general'
    const newTodos = { ...todos }
    newTodos[date] = newTodos[date].filter((_, i) => i !== index)
    setTodos(newTodos)
  }

  const currentTodos = todos[selectedDate || 'general'] || []

  return (
    <div>
      <div className="flex justify-between items-center mb-3">
        <h2 className="text-lg font-medium">{selectedDate || 'General'}</h2>
        <button onClick={addTodo} className="px-3 py-1 bg-cyan-700 text-white rounded">+ Add</button>
      </div>
      <ul className="space-y-2">
        {currentTodos.map((todo, i) => (
          <li key={i} className="flex justify-between items-center bg-cyan-800 rounded px-3 py-2">
            <span>{todo.text}</span>
            <div className="space-x-2">
              <button onClick={() => editTodo(i)} className="px-2 py-1 bg-cyan-600 rounded">Edit</button>
              <button onClick={() => deleteTodo(i)} className="px-2 py-1 bg-red-600 text-white rounded">Del</button>
            </div>
          </li>
        ))}
      </ul>

      <Modal
        open={modalOpen}
        title={editingIndex === null ? 'New Task' : 'Edit Task'}
        value={modalValue}
        onChange={setModalValue}
        onClose={() => setModalOpen(false)}
        onSubmit={saveTodo}
      />
    </div>
  )
}
