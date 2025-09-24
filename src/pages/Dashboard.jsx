import React, { useEffect, useState } from 'react'
import api from '../api/axios'
import { useAuth } from '../context/AuthContext'

export default function Dashboard() {
  const { user } = useAuth()
  const [stats, setStats] = useState({ employees: 0, pendingLeaves: 0, attendanceToday: 0 })

  async function loadSummary() {
    try {
      let employees = 0
      let leaves = []
      let attendance = []
      if (user.role_id === 1 || user.role_id === 2) {
        const em = await api.get('/employees'); employees = em.data.length
        leaves = (await api.get('/leaves')).data
        attendance = (await api.get('/attendance')).data
      } else {
        const profile = await api.get('/employees/profile')
        employees = 1
        leaves = (await api.get('/leaves')).data
        attendance = (await api.get('/attendance')).data
      }
      const pendingLeaves = leaves.filter(l => l.status === 'pending').length
      const today = new Date().toISOString().split('T')[0]
      const attendanceToday = attendance.filter(a => a.date === today).length
      setStats({ employees, pendingLeaves, attendanceToday })
    } catch (err) { console.error(err) }
  }

  useEffect(() => { loadSummary() }, [])

  return (
    <div className="grid grid-cols-3 gap-6">
      <div className="card">
        <h3 className="font-semibold">Total employees</h3>
        <div className="text-3xl font-bold">{stats.employees}</div>
      </div>

      <div className="card">
        <h3 className="font-semibold">Pending leaves</h3>
        <div className="text-3xl font-bold">{stats.pendingLeaves}</div>
      </div>

      <div className="card">
        <h3 className="font-semibold">Attendance today</h3>
        <div className="text-3xl font-bold">{stats.attendanceToday}</div>
      </div>
    </div>
  )
}
