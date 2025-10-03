import React, { useState, useEffect } from 'react'
import dayjs from 'dayjs'
import Modal from './Modal.jsx'

export default function Calendar({ onSelectDate }) {
  const [currentMonth, setCurrentMonth] = useState(dayjs())
  const [events, setEvents] = useState(() => {
    const saved = localStorage.getItem('events')
    return saved ? JSON.parse(saved) : {}
  })
  const [selected, setSelected] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [modalValue, setModalValue] = useState('')

  useEffect(() => {
    localStorage.setItem('events', JSON.stringify(events))
  }, [events])

  const start = currentMonth.startOf('month').startOf('week')
  const end = currentMonth.endOf('month').endOf('week')
  const days = []
  let d = start
  while (d.isBefore(end) || d.isSame(end)) {
    days.push(d)
    d = d.add(1, 'day')
  }

  const handleSelect = (day) => {
    setSelected(day.format('YYYY-MM-DD'))
    onSelectDate(day.format('YYYY-MM-DD'))
  }

  const openModal = (day) => {
    const dateStr = day.format('YYYY-MM-DD')
    setSelected(dateStr)
    onSelectDate(dateStr)
    setModalValue(events[dateStr] || '')
    setModalOpen(true)
  }

  const saveEvent = () => {
    setEvents({ ...events, [selected]: modalValue })
    setModalOpen(false)
  }

  return (
    <div>
      <div className="flex justify-between mb-4">
        <button onClick={() => setCurrentMonth(currentMonth.subtract(1, 'month'))} className="px-3 py-1 bg-cyan-800 rounded">Prev</button>
        <h2 className="text-xl font-semibold">{currentMonth.format('MMMM YYYY')}</h2>
        <button onClick={() => setCurrentMonth(currentMonth.add(1, 'month'))} className="px-3 py-1 bg-cyan-800 rounded">Next</button>
      </div>
      <div className="grid grid-cols-7 gap-1">
        {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d => (
          <div key={d} className="text-center font-medium text-cyan-300">{d}</div>
        ))}
        {days.map(day => {
          const dateStr = day.format('YYYY-MM-DD')
          const isSelected = selected === dateStr
          return (
            <div
              key={dateStr}
              onClick={() => handleSelect(day)}
              onDoubleClick={() => openModal(day)}
              className={`h-20 border border-cyan-800 cursor-pointer p-1 relative rounded 
                ${isSelected ? 'bg-cyan-700' : 'hover:bg-cyan-800'}`}
            >
              <div className="text-sm">{day.date()}</div>
              {events[dateStr] && (
                <div className="absolute bottom-1 left-1 right-1 text-xs bg-cyan-600 rounded px-1 truncate">
                  {events[dateStr]}
                </div>
              )}
            </div>
          )
        })}
      </div>
      <p className="mt-3 text-sm text-cyan-300">Click once to select a date. Double-click to add/edit an event.</p>

      <Modal
        open={modalOpen}
        title={`Event for ${selected}`}
        value={modalValue}
        onChange={setModalValue}
        onClose={() => setModalOpen(false)}
        onSubmit={saveEvent}
      />
    </div>
  )
}
