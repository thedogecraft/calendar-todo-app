import { useState } from 'react'
import Calendar from './Calendar.jsx'
import TodoList from './TodoList.jsx'

export default function App() {
  const [selectedDate, setSelectedDate] = useState(null)
  return (
    <div className="flex flex-col md:flex-row h-screen text-gray-100 bg-cyan-950">
      <div className="md:w-2/3 p-6">
        <h1 className="text-3xl font-bold mb-4">Calendar</h1>
        <Calendar onSelectDate={setSelectedDate} />
      </div>
      <div className="md:w-1/3 p-6 bg-cyan-900 rounded-tl-2xl md:rounded-l-2xl shadow-xl">
        <h1 className="text-3xl font-bold mb-4">Todo List</h1>
        <TodoList selectedDate={selectedDate} />
      </div>
    </div>
  )
}
