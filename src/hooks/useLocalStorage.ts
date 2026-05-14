// useLocalStorage is a reusable React hook for managing state with localStorage persistence.
// It works like useState but automatically saves to the browser's local storage.

import { useState, useEffect } from 'react'
import { loadFromStorage, saveToStorage } from '../lib/storage'

/**
 * A custom hook that manages state with automatic localStorage persistence.
 * @param key - The localStorage key to use
 * @param initialValue - The default value if nothing is stored yet
 * @returns [value, setValue] - Just like useState!
 *
 * How it works:
 * 1. On first render, load from localStorage (or use initialValue)
 * 2. When value changes, save it to localStorage
 * 3. If you refresh the page, the value persists!
 */
export function useLocalStorage<T>(key: string, initialValue: T) {
  // Initialize state from localStorage or use the provided initial value
  const [value, setValue] = useState<T>(() => {
    return loadFromStorage(key, initialValue)
  })

  // Whenever value changes, save it to localStorage
  // This dependency array means: run this effect whenever 'value' or 'key' changes
  useEffect(() => {
    saveToStorage(key, value)
  }, [key, value])

  // Return exactly like useState so it's a drop-in replacement
  return [value, setValue] as const
}
