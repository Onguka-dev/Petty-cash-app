// storage.ts contains safe helper functions for LocalStorage operations.
// Keep browser storage logic separate from React component code.

/**
 * Load a value from localStorage with automatic JSON parsing.
 * @param key - The localStorage key to retrieve
 * @param fallback - The default value if key is not found or parsing fails
 * @returns The parsed value or fallback
 *
 * Why try/catch? LocalStorage can fail if:
 * - Browser storage quota is exceeded
 * - User disabled localStorage
 * - Data is corrupted (invalid JSON)
 */
export function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const item = window.localStorage.getItem(key)
    if (item === null) {
      return fallback
    }
    // JSON.parse converts a string back into a JavaScript object/array
    return JSON.parse(item) as T
  } catch (error) {
    // If something goes wrong, silently return the fallback value
    console.warn(`Failed to load "${key}" from localStorage:`, error)
    return fallback
  }
}

/**
 * Save a value to localStorage with automatic JSON serialization.
 * @param key - The localStorage key to store under
 * @param value - The value to save (will be JSON serialized)
 *
 * Why JSON.stringify? LocalStorage only stores strings.
 * JSON.stringify converts objects/arrays into strings like: {"name":"John"}
 */
export function saveToStorage<T>(key: string, value: T): void {
  try {
    // JSON.stringify converts a JavaScript object/array into a JSON string
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch (error) {
    // This can happen if storage quota is exceeded or localStorage is disabled
    console.warn(`Failed to save "${key}" to localStorage:`, error)
  }
}
