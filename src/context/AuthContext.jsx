import React, { createContext, useContext, useEffect, useState } from 'react'
import api from '../api/axios'

const AuthContext = createContext()

export function useAuth() { return useContext(AuthContext) }

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem('user')
    return raw ? JSON.parse(raw) : null
  })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (token && !user) {
      fetchProfile().catch(()=>{})
    }
  }, [])

  async function login(email, password) {
    setLoading(true)
    try {
      const res = await api.post('/auth/login', { email, password })
      const { token, user: loginUser } = res.data
      if (!token) throw new Error('No token returned')
      localStorage.setItem('token', token)
      // if backend returned user with role string, fetch canonical profile
      await fetchProfile()
      setLoading(false)
      return true
    } catch (err) {
      setLoading(false)
      throw err
    }
  }

  async function fetchProfile() {
    try {
      const res = await api.get('/employees/profile')
      const profile = res.data
      const safe = { id: profile.id, name: profile.name, email: profile.email, role_id: profile.role_id }
      localStorage.setItem('user', JSON.stringify(safe))
      setUser(safe)
      return safe
    } catch (err) {
      const raw = localStorage.getItem('user')
      if (raw) { setUser(JSON.parse(raw)); return JSON.parse(raw) }
      throw err
    }
  }

  function logout() {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setUser(null)
    window.location.href = '/login'
  }

  const value = { user, login, logout, fetchProfile, loading }
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
