import { useCallback, useState } from 'react'
import { AuthContext } from './authContext.js'
import {
  getCurrentUser,
  loginUser,
  logoutUser,
  registerUser,
} from '../services/auth.js'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getCurrentUser())

  const login = useCallback(async (credentials) => {
    const nextUser = await loginUser(credentials)
    setUser(nextUser)
    return nextUser
  }, [])

  const register = useCallback(async (details) => {
    const nextUser = await registerUser(details)
    setUser(nextUser)
    return nextUser
  }, [])

  const logout = useCallback(() => {
    logoutUser()
    setUser(null)
  }, [])

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
