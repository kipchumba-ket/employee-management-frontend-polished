import React, { useEffect, useState } from 'react'
import api from '../api/axios'
import { useAuth } from '../context/AuthContext'

export default function Attendance() {
  const { user } = useAuth()
  const [records, setRecords] = useState([])
  const [status, setStatus] = useState('')
  const [loading, setLoading] = useState(false)

  async function load() {
    setLoading(true)
    try {
      const res = await api.get('/attendance')
      setRecords(res.data)
      setLoading(false)
    } catch (err) { setLoading(false); console.error(err) }
  }

  useEffect(() => { load() }, [])

  async function mark() {
    if (!status) return alert('Select status')
    try {
      await api.post('/attendance', { status })
      alert('Marked')
      setStatus('')
      load()
    } catch (err) { alert(err.response?.data?.message || 'Error') }
  }

  return (
    <div>
      <div className="card mb-6">
        <h2 className="font-semibold mb-3">Mark attendance</h2>
        <div className="flex gap-3 items-center">
          <select className="p-2 border rounded" value={status} onChange={e=>setStatus(e.target.value)}>
            <option value="">-- Select --</option>
            <option value="Present">Present</option>
            <option value="Absent">Absent</option>
            <option value="Leave">Leave</option>
          </select>
          <button onClick={mark} className="bg-blue-600 text-white px-4 py-2 rounded">Submit</button>
        </div>
      </div>

      <div className="card">
        <h2 className="font-semibold mb-3">Records</h2>
        <table className="w-full border">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2">Date</th>
              <th className="border p-2">Status</th>
              <th className="border p-2">Employee</th>
            </tr>
          </thead>
          <tbody>
            {records.map(r => (
              <tr key={r.id}>
                <td className="border p-2">{r.date}</td>
                <td className="border p-2">{r.status}</td>
                <td className="border p-2">{r.name || r.user_id}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {loading && <div className="mt-3"><div className="kicker">Loading...</div></div>}
        {!loading && records.length === 0 && <div className="empty-state">No attendance records found.</div>}
      </div>
    </div>
  )
}
