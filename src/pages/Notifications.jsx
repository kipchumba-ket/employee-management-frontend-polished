import React, { useEffect, useState } from 'react'
import api from '../api/axios'
import { useAuth } from '../context/AuthContext'

export default function Notifications() {
  const { user } = useAuth()
  const [items, setItems] = useState([])
  const [form, setForm] = useState({ user_id: '', type: '', message: '' })
  const [loading, setLoading] = useState(false)

  async function load() {
    setLoading(true)
    try {
      const res = await api.get('/notifications')
      const parsed = res.data.map(i => ({ ...i, data: typeof i.data === 'string' ? JSON.parse(i.data) : i.data }))
      setItems(parsed)
      setLoading(false)
    } catch (err) { setLoading(false); console.error(err) }
  }

  useEffect(() => { load() }, [])

  async function create(e) {
    e.preventDefault()
    try {
      await api.post('/notifications', { user_id: Number(form.user_id), type: form.type, data: { message: form.message } })
      setForm({ user_id: '', type: '', message: '' })
      load()
    } catch (err) { alert(err.response?.data?.message || 'Error') }
  }

  async function markRead(id) {
    try {
      await api.put(`/notifications/${id}/read`)
      load()
    } catch (err) { alert(err.response?.data?.message || 'Error') }
  }

  return (
    <div>
      {(user.role_id === 1 || user.role_id === 2) && (
        <div className="card mb-6">
          <h2 className="font-semibold mb-3">Create notification</h2>
          <form onSubmit={create} className="grid grid-cols-3 gap-3">
            <input className="p-2 border rounded" placeholder="User ID" value={form.user_id} onChange={e=>setForm({...form,user_id:e.target.value})} required />
            <input className="p-2 border rounded" placeholder="Type" value={form.type} onChange={e=>setForm({...form,type:e.target.value})} required />
            <input className="p-2 border rounded" placeholder="Message" value={form.message} onChange={e=>setForm({...form,message:e.target.value})} required />
            <button className="col-span-3 bg-blue-600 text-white py-2 rounded" type="submit">Create</button>
          </form>
        </div>
      )}

      <div className="card">
        <h2 className="font-semibold mb-3">Notifications</h2>
        <table className="w-full border">
          <thead>
            <tr className="bg-gray-100">
              {user.role_id !== 3 && <th className="border p-2">User</th>}
              <th className="border p-2">Type</th>
              <th className="border p-2">Message</th>
              <th className="border p-2">Status</th>
              <th className="border p-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {items.map(n => (
              <tr key={n.id}>
                {user.role_id !== 3 && <td className="border p-2">{n.name} ({n.email})</td>}
                <td className="border p-2">{n.type}</td>
                <td className="border p-2">{n.data?.message}</td>
                <td className="border p-2">{n.read_at ? 'Read' : 'Unread'}</td>
                <td className="border p-2">{!n.read_at && <button onClick={()=>markRead(n.id)} className="px-3 py-1 bg-green-600 text-white rounded">Mark as read</button>}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {loading && <div className="mt-3"><div className="kicker">Loading...</div></div>}
        {!loading && items.length === 0 && <div className="empty-state">No notifications yet.</div>}
      </div>
    </div>
  )
}
