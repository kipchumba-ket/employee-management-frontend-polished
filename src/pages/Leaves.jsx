import React, { useEffect, useState } from 'react'
import api from '../api/axios'
import { useAuth } from '../context/AuthContext'

export default function Leaves() {
  const { user } = useAuth()
  const [leaves, setLeaves] = useState([])
  const [form, setForm] = useState({ type: '', start_date: '', end_date: '', reason: '' })
  const [loading, setLoading] = useState(false)

  async function load() {
    setLoading(true)
    try {
      const res = await api.get('/leaves')
      setLeaves(res.data)
      setLoading(false)
    } catch (err) { setLoading(false); console.error(err) }
  }

  useEffect(() => { load() }, [])

  async function apply(e) {
    e.preventDefault()
    try {
      await api.post('/leaves', form)
      alert('Applied')
      setForm({ type: '', start_date: '', end_date: '', reason: '' })
      load()
    } catch (err) { alert(err.response?.data?.message || 'Error') }
  }

  async function action(id, act) {
    try {
      await api.put(`/leaves/${id}/${act}`)
      alert(`${act}d`)
      load()
    } catch (err) { alert(err.response?.data?.message || 'Error') }
  }

  return (
    <div>
      {user.role_id === 3 && (
        <div className="card mb-6">
          <h2 className="font-semibold mb-3">Apply for leave</h2>
          <form onSubmit={apply} className="grid grid-cols-2 gap-3">
            <select className="p-2 border rounded" value={form.type} onChange={e=>setForm({...form,type:e.target.value})} required>
              <option value="">Type</option>
              <option value="Sick">Sick</option>
              <option value="Vacation">Vacation</option>
              <option value="Other">Other</option>
            </select>
            <input type="date" className="p-2 border rounded" value={form.start_date} onChange={e=>setForm({...form,start_date:e.target.value})} required />
            <input type="date" className="p-2 border rounded" value={form.end_date} onChange={e=>setForm({...form,end_date:e.target.value})} required />
            <input className="p-2 border rounded col-span-2" placeholder="Reason" value={form.reason} onChange={e=>setForm({...form,reason:e.target.value})} />
            <button type="submit" className="col-span-2 bg-blue-600 text-white py-2 rounded">Apply</button>
          </form>
        </div>
      )}

      <div className="card">
        <h2 className="font-semibold mb-3">Leave requests</h2>
        <table className="w-full border">
          <thead>
            <tr className="bg-gray-100">
              {user.role_id !== 3 && <th className="border p-2">Employee</th>}
              <th className="border p-2">Type</th>
              <th className="border p-2">Start</th>
              <th className="border p-2">End</th>
              <th className="border p-2">Reason</th>
              <th className="border p-2">Status</th>
              {user.role_id !== 3 && <th className="border p-2">Actions</th>}
            </tr>
          </thead>
          <tbody>
            {leaves.map(l => (
              <tr key={l.id}>
                {user.role_id !== 3 && <td className="border p-2">{l.name} ({l.email})</td>}
                <td className="border p-2">{l.type}</td>
                <td className="border p-2">{l.start_date}</td>
                <td className="border p-2">{l.end_date}</td>
                <td className="border p-2">{l.reason}</td>
                <td className="border p-2">{l.status}</td>
                {user.role_id !== 3 && (
                  <td className="border p-2 flex gap-2">
                    <button onClick={()=>action(l.id,'approve')} className="px-3 py-1 bg-green-600 text-white rounded">Approve</button>
                    <button onClick={()=>action(l.id,'reject')} className="px-3 py-1 bg-red-600 text-white rounded">Reject</button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
        {loading && <div className="mt-3"><div className="kicker">Loading...</div></div>}
        {!loading && leaves.length === 0 && <div className="empty-state">No leave requests found.</div>}
      </div>
    </div>
  )
}
