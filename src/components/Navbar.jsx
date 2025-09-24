import React, { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import api from '../api/axios'
import { useToast } from '../context/ToastContext'

export default function Navbar() {
  const { user, logout } = useAuth()
  const [unread, setUnread] = useState(0)
  const toast = useToast()
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light')

  async function loadUnread() {
    try {
      const res = await api.get('/notifications')
      const items = res.data
      const parsed = items.map(i => ({ ...i, data: typeof i.data === 'string' ? JSON.parse(i.data) : i.data }))
      const count = parsed.filter(x => !x.read_at).length
      setUnread(count)
    } catch (err) {
      setUnread(0)
    }
  }

  useEffect(() => {
    loadUnread()
    const id = setInterval(loadUnread, 30000)
    return () => clearInterval(id)
  }, [])

  function toggleTheme() {
    if (theme === 'dark') {
      document.documentElement.classList.remove('dark')
      localStorage.setItem('theme', 'light')
      setTheme('light')
      toast.push('Switched to light mode')
    } else {
      document.documentElement.classList.add('dark')
      localStorage.setItem('theme', 'dark')
      setTheme('dark')
      toast.push('Switched to dark mode')
    }
  }

  return (
    <div className="w-full bg-white dark:bg-[#071126] shadow flex items-center justify-between px-6 py-3">
      <div className="flex items-center gap-4">
        <button className="text-xl font-bold text-gray-800 dark:text-white">HR Dashboard</button>
      </div>

      <div className="flex items-center gap-4">
        <button onClick={toggleTheme} className="px-3 py-1 rounded bg-gray-100 dark:bg-gray-800 text-sm">
          {theme === 'dark' ? 'Light' : 'Dark'}
        </button>

        <div className="relative">
          <svg className="w-6 h-6 text-gray-600 dark:text-gray-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 10-12 0v3.159c0 .538-.214 1.055-.595 1.437L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
          {unread > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {unread}
            </span>
          )}
        </div>

        <div className="text-sm text-gray-700 dark:text-gray-200">{user?.name || user?.email}</div>

        <button onClick={logout} className="bg-red-600 px-3 py-1 rounded text-white">Logout</button>
      </div>
    </div>
  )
}
