import { useEffect, useState } from 'react'

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    if (typeof window === 'undefined') {
      return initialValue
    }

    const sessionKey = `${key}-session`
    const sessionActive = window.sessionStorage.getItem(sessionKey)

    if (!sessionActive) {
      window.sessionStorage.setItem(sessionKey, 'active')
      try {
        window.localStorage.removeItem(key)
      } catch {
        // Ignore storage removal failures.
      }
      return initialValue
    }

    try {
      const stored = window.localStorage.getItem(key)
      return stored ? (JSON.parse(stored) as T) : initialValue
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Ignore storage write failures.
    }
  }, [key, value])

  return [value, setValue] as const
}
