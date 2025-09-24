import React, { useEffect, useState } from 'react'
import api from '../api/axios'
import { useAuth } from '../context/AuthContext'

export default function Payroll() {
  const { user } = useAuth()
  const [runs, setRuns] = useState([])
  const [payslips, setPayslips] = useState([])
  const [form, setForm] = useState({ period_start: '', period_end: '' })
  const [loading, setLoading] = useState(false)

  async function load() {
    setLoading(true)
    try {
      if (user.role_id === 1 || user.role_id === 2) {
        const resRuns = await api.get('/payroll')
        setRuns(resRuns.data)
      setLoading(false)
      }
      const res = await api.get('/payroll/payslips')
      setPayslips(res.data)
      setLoading(false)
    } catch (err) { setLoading(false); console.error(err) }
  }

  useEffect(() => { load() }, [])

  async function createRun(e) {
    e.preventDefault()
    try {
      await api.post('/payroll', form)
      setForm({ period_start: '', period_end: '' })
      load()
    } catch (err) { alert(err.response?.data?.message || 'Error') }
  }

  async function generate(id) {
    try {
      await api.put(`/payroll/${id}/generate`)
      load()
    } catch (err) { alert(err.response?.data?.message || 'Error') }
  }

  return (
    <div>
      {(user.role_id === 1 || user.role_id === 2) && (
        <div className="card mb-6">
          <h2 className="font-semibold mb-3">Create payroll run</h2>
          <form onSubmit={createRun} className="flex gap-3 items-center">
            <input type="date" value={form.period_start} onChange={e=>setForm({...form,period_start:e.target.value})} className="p-2 border rounded" required />
            <input type="date" value={form.period_end} onChange={e=>setForm({...form,period_end:e.target.value})} className="p-2 border rounded" required />
            <button className="bg-blue-600 text-white px-4 py-2 rounded" type="submit">Create</button>
          </form>

          <h3 className="mt-6 font-semibold">Payroll runs</h3>
          <table className="w-full border mt-2">
            <thead>
              <tr className="bg-gray-100">
                <th className="border p-2">ID</th>
                <th className="border p-2">Period</th>
                <th className="border p-2">Status</th>
                <th className="border p-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {runs.map(r=> (
                <tr key={r.id}>
                  <td className="border p-2">{r.id}</td>
                  <td className="border p-2">{r.period_start} → {r.period_end}</td>
                  <td className="border p-2">{r.status}</td>
                  <td className="border p-2">{r.status === 'draft' && <button onClick={()=>generate(r.id)} className="px-3 py-1 bg-green-600 text-white rounded">Generate</button>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="card">
        <h2 className="font-semibold mb-3">Payslips</h2>
        <table className="w-full border">
          <thead>
            <tr className="bg-gray-100">
              {(user.role_id === 1 || user.role_id === 2) && <th className="border p-2">Employee</th>}
              <th className="border p-2">Gross</th>
              <th className="border p-2">Deductions</th>
              <th className="border p-2">Net</th>
            </tr>
          </thead>
          <tbody>
            {payslips.map(p => (
              <tr key={p.id}>
                {(user.role_id === 1 || user.role_id === 2) && <td className="border p-2">{p.first_name} {p.last_name}</td>}
                <td className="border p-2">{p.gross_pay}</td>
                <td className="border p-2">{typeof p.deductions === 'string' ? JSON.parse(p.deductions).tax : p.deductions?.tax}</td>
                <td className="border p-2 font-bold">{p.net_pay}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {loading && <div className="mt-3"><div className="kicker">Loading...</div></div>}
        {!loading && payslips.length === 0 && <div className="empty-state">No payslips found.</div>}
      </div>
    </div>
  )
}
