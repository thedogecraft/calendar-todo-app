export default function Modal({ open, title, value, onChange, onClose, onSubmit }) {
  if (!open) return null
  return (
    <div className="fixed inset-0 bg-black/30 bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-cyan-950 rounded-lg w-96 p-6 shadow-lg border-2 border-cyan-600">
        <h2 className="text-xl font-semibold mb-4 text-cyan-100">{title}</h2>
        <textarea
          value={value}
          onChange={e => onChange(e.target.value)}
          className="w-full h-24 p-2 mb-4 rounded border border-cyan-600 bg-cyan-900 text-cyan-50 focus:outline-none focus:ring-2 focus:ring-cyan-500"
        />
        <div className="flex justify-end space-x-2">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded border border-cyan-600 hover:bg-cyan-800 text-cyan-100"
          >
            Cancel
          </button>
          <button
            onClick={onSubmit}
            className="px-4 py-2 rounded bg-cyan-600 hover:bg-cyan-500 text-white"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  )
}
