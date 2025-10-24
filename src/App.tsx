import useStore from './store/useStore'
import type { StoreState } from './store/useStore'
import './App.css'

function App() {
  const count = useStore((s: StoreState) => s.count)
  const increment = useStore((s: StoreState) => s.increment)
  const reset = useStore((s: StoreState) => s.reset)

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="p-8 bg-white rounded-lg shadow-md">
        <h1 className="text-2xl font-bold mb-4">Vite + Tailwind + Zustand</h1>
        <p className="mb-4">Count: <span className="font-mono">{count}</span></p>
        <div className="flex gap-2">
          <button
            onClick={increment}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Increment
          </button>
          <button
            onClick={reset}
            className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  )
}

export default App
