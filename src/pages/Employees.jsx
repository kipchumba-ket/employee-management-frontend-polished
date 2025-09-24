import React, { useEffect, useState } from 'react'
import api from '../api/axios'
import { useAuth } from '../context/AuthContext'

export default function Employees() {
  const { user } = useAuth()
  const [employees, setEmployees] = useState([])
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', password: '', role_id: 3 })
  const [editingId, setEditingId] = useState(null)

  async function loadEmployees() {
    setLoading(true)
    try {
      const res = await api.get('/employees')
      setEmployees(res.data)
      setLoading(false)
    } catch (err) {
      setLoading(false)
      alert(err.response?.data?.message || 'Could not load employees')
    }
  }

  useEffect(() => { loadEmployees() }, [])

  async function handleSubmit(e) {
    e.preventDefault()
    try {
      if (editingId) {
        await api.put(`/employees/${editingId}`, { name: form.name, email: form.email, role_id: form.role_id })
        alert('Updated')
      } else {
        await api.post('/employees', form)
        alert('Created')
      }
      setForm({ name: '', email: '', password: '', role_id: 3 })
      setEditingId(null)
      loadEmployees()
    } catch (err) {
      setLoading(false)
      alert(err.response?.data?.message || 'Error saving employee')
    }
  }

  function handleEdit(emp) {
    setForm({ name: emp.name || '', email: emp.email || '', password: '', role_id: emp.role_id || 3 })
    setEditingId(emp.id)
  }

  async function handleDelete(id) {
    if (!confirm('Delete employee?')) return
    try {
      await api.delete(`/employees/${id}`)
      alert('Deleted')
      loadEmployees()
    } catch (err) {
      setLoading(false)
      alert(err.response?.data?.message || 'Error deleting')
    }
  }

  if (!(user.role_id === 1 || user.role_id === 2)) return <div className="card">Access denied</div>

  return (
    <div>
      <div className="card mb-6">
        <h2 className="font-semibold mb-3">{editingId ? 'Edit employee' : 'Add employee'}</h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-3">
          <input className="p-2 border rounded" placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required />
          <input className="p-2 border rounded" placeholder="Email" type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required />
          {!editingId && <input className="p-2 border rounded" placeholder="Password" type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} required />}
          <select className="p-2 border rounded" value={form.role_id} onChange={e=>setForm({...form,role_id:parseInt(e.target.value)})}>
            <option value={1}>Admin</option>
            <option value={2}>Manager</option>
            <option value={3}>Employee</option>
          </select>
          <button className="col-span-2 bg-blue-600 text-white py-2 rounded" type="submit">{editingId ? 'Update' : 'Create'}</button>
        </form>
      </div>

      <div className="card">
        <h2 className="font-semibold mb-3">All employees</h2>
        <table className="w-full border">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2">ID</th>
              <th className="border p-2">Name</th>
              <th className="border p-2">Email</th>
              <th className="border p-2">Role</th>
              <th className="border p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map(emp => (
              <tr key={emp.id}>
                <td className="border p-2">{emp.id}</td>
                <td className="border p-2">{emp.name}</td>
                <td className="border p-2">{emp.email}</td>
                <td className="border p-2">{emp.role_id === 1 ? 'Admin' : emp.role_id === 2 ? 'Manager' : 'Employee'}</td>
                <td className="border p-2 flex gap-2">
                  <button onClick={()=>handleEdit(emp)} className="px-3 py-1 bg-yellow-500 text-white rounded">Edit</button>
                  <button onClick={()=>handleDelete(emp.id)} className="px-3 py-1 bg-red-600 text-white rounded">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {loading && <div className="mt-3"><div className="kicker">Loading...</div></div>}
        {!loading && employees.length === 0 && <div className="empty-state">No employees found. Create one using the form above.</div>}
      </div>
    </div>
  )
}
