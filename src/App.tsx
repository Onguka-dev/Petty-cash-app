/*
  Vite is the build tool that runs the dev server and bundles the app.
  React is the JavaScript library that renders our page components.
  Tailwind gives us utility classes for styling without writing custom CSS.
  LocalStorage is the browser's way to save data that persists after refresh.
*/

import { useLocalStorage } from './hooks/useLocalStorage'

function App() {
  // Demo: Use the useLocalStorage hook to persist a counter across page refreshes
  const [count, setCount] = useLocalStorage<number>('demo-counter', 0)

  // Demo: Use it with an array too
  const [messages, setMessages] = useLocalStorage<string[]>('demo-messages', [])

  const handleAddMessage = () => {
    setMessages([...messages, `Message ${new Date().toLocaleTimeString()}`])
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 flex items-center justify-center px-6 py-12">
      <section className="max-w-2xl rounded-3xl border border-slate-200 bg-white/90 p-10 shadow-xl shadow-slate-200/70 backdrop-blur-sm">
        <h1 className="text-4xl font-semibold text-slate-900 text-center">
          Green Wells Petty Cash App
        </h1>
        <p className="mt-4 text-center text-slate-600 text-lg">
          LocalStorage learning version
        </p>
        <div className="mt-8 rounded-2xl bg-slate-100 p-6 text-slate-700">
          <p className="text-center font-medium">
            Tailwind is working because these classes are applied by the framework.
          </p>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <span className="rounded-full bg-sky-100 px-4 py-2 text-center text-sky-700">
              Vite dev server
            </span>
            <span className="rounded-full bg-emerald-100 px-4 py-2 text-center text-emerald-700">
              React view layer
            </span>
            <span className="rounded-full bg-indigo-100 px-4 py-2 text-center text-indigo-700">
              Tailwind styling
            </span>
          </div>

          {/* Demo: localStorage persistence */}
          <div className="mt-8 space-y-6 border-t border-slate-300 pt-6">
            <div>
              <h2 className="font-semibold text-slate-900 mb-3">
                Demo: useLocalStorage Hook
              </h2>
              <p className="text-sm text-slate-600 mb-4">
                Try clicking the buttons below, then refresh the page. The values persist!
              </p>

              {/* Counter demo */}
              <div className="bg-white rounded-lg p-4 mb-4">
                <p className="text-sm text-slate-600 mb-2">
                  Demo Counter: <span className="font-bold text-slate-900">{count}</span>
                </p>
                <div className="flex gap-2">
                  <button
                    onClick={() => setCount(count + 1)}
                    className="px-4 py-2 bg-sky-500 text-white rounded-lg hover:bg-sky-600 transition-colors text-sm"
                  >
                    Increment
                  </button>
                  <button
                    onClick={() => setCount(0)}
                    className="px-4 py-2 bg-slate-400 text-white rounded-lg hover:bg-slate-500 transition-colors text-sm"
                  >
                    Reset
                  </button>
                </div>
              </div>

              {/* Messages demo */}
              <div className="bg-white rounded-lg p-4">
                <p className="text-sm text-slate-600 mb-2">
                  Demo Messages: <span className="font-bold text-slate-900">{messages.length}</span>
                </p>
                <button
                  onClick={handleAddMessage}
                  className="px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors text-sm mb-3"
                >
                  Add Message
                </button>
                {messages.length > 0 && (
                  <ul className="space-y-1 bg-slate-50 p-3 rounded border border-slate-200 max-h-32 overflow-y-auto">
                    {messages.map((msg, idx) => (
                      <li key={idx} className="text-xs text-slate-700">
                        • {msg}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default App
