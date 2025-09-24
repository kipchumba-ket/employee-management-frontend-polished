import React from 'react'
import { NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Sidebar() {
  const { user } = useAuth()
  const menu = [
    { name: 'Dashboard', to: '/' },
    { name: 'Leaves', to: '/leaves' },
    { name: 'Attendance', to: '/attendance' },
    { name: 'Notifications', to: '/notifications' },
    { name: 'Payroll', to: '/payroll' },
  ]

  return (
    <aside className="w-64 bg-gradient-to-b from-[#0f172a] to-[#111827] text-white min-h-screen flex flex-col">
      <div className="p-4 border-b border-black/20">
        <h1 className="text-lg font-bold">Employee System</h1>
        <div className="text-sm text-gray-300 mt-1">{user?.email}</div>
      </div>
      <nav className="p-4">
        <ul className="space-y-2">
          {menu.map((m) => (
            <li key={m.to}>
              <NavLink to={m.to}
                className={({isActive}) => `block px-3 py-2 rounded-md transition ${isActive ? 'bg-white/10' : 'hover:bg-white/5'}`}>
                {m.name}
              </NavLink>
            </li>
          ))}

          {(user?.role_id === 1 || user?.role_id === 2) && (
            <li>
              <NavLink to="/employees" className={({isActive}) => `block px-3 py-2 rounded-md transition ${isActive ? 'bg-white/10' : 'hover:bg-white/5'}`}>
                Employees
              </NavLink>
            </li>
          )}
        </ul>
      </nav>
      <div className="mt-auto p-4 text-xs text-gray-400">
        © {new Date().getFullYear()} HR Suite
      </div>
    </aside>
  )
}
