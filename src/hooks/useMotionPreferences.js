import { createContext, useContext } from 'react'

export const MotionPreferencesContext = createContext(null)

export function useMotionPreferences() {
  const preferences = useContext(MotionPreferencesContext)
  if (!preferences) {
    throw new Error('Wrap animated components in MotionPreferencesProvider.')
  }
  return preferences
}
