import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import StatusBadge from '../components/StatusBadge'

import {ErrorMessage} from '../components/ErrorMessage'

const FILTERS = [
  { value: 'pending', label: 'Pending' },
  { value: 'on_the_way', label: 'Waa socdaa' },
  { value: 'delivered', label: 'La keenay' },
  { value: 'all', label: 'Dhammaan' },
]

export default function AdminOrders() {
  const [orders, setOrders] = useState([])
  const [filter, setFilter] = useState('pending')
  const [loading, setLoading] = useState(true)
  const [busyId, setBusyId] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    loadOrders()
  }, [])

  async function loadOrders() {
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false })
    if (error) setError(error.message)
    else setOrders(data)
    setLoading(false)
  }

  async function setStatus(id, status) {
    setError('')
    setBusyId(id)
    const { error } = await supabase.from('orders').update({ status }).eq('id', id)
    setBusyId(null)
    if (error) return setError(error.message)
    loadOrders()
  }

 

  const visible = filter === 'all' ? orders : orders.filter((o) => o.status === filter)

  return (
    <div className="mx-auto max-w-md p-5">
      <Link to="/profile" className="text-sm font-semibold text-orange-700">
        Dib u noqo
      </Link>
      <h1 className="mt-3 text-3xl font-bold">Admin: Dalabyada</h1>

      <div className="mt-4 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={`rounded-full px-4 py-2 text-sm font-semibold ${
              filter === f.value
                ? 'bg-orange-700 text-white'
                : 'border border-stone-300 bg-white'
            }`}
          >
            {f.label} ({f.value === 'all' ? orders.length : orders.filter((o) => o.status === f.value).length})
          </button>
        ))}
      </div>

      <ErrorMessage message={error} />

      {!error && visible.length === 0 && (
        <p className="mt-4 text-stone-600">Dalab ma jiro.</p>
      )}

      {visible.map((o) => (
        <div key={o.id} className="mt-3 rounded-2xl border border-orange-100 bg-white p-4">
          <div className="flex items-center justify-between">
            <strong>${Number(o.total).toFixed(2)}</strong>
            <StatusBadge status={o.status} />
          </div>

          <p className="mt-2 text-sm text-stone-600">
            {o.items.map((i) => `${i.name} x${i.qty}`).join(', ')}
          </p>
          <p className="mt-1 text-sm text-stone-500">Cinwaan: {o.address}</p>
          <p className="mt-1 text-xs text-stone-400">
            {new Date(o.created_at).toLocaleString()}
          </p>

          {o.status === 'pending' && (
            <button
              onClick={() => setStatus(o.id, 'on_the_way')}
              disabled={busyId === o.id}
              className="mt-3 h-11 w-full rounded-xl bg-orange-700 font-semibold text-white disabled:opacity-50"
            >
              Aqbal (Waa socdaa)
            </button>
          )}

          {o.status === 'on_the_way' && (
            <button
              onClick={() => setStatus(o.id, 'delivered')}
              disabled={busyId === o.id}
              className="mt-3 h-11 w-full rounded-xl bg-green-700 font-semibold text-white disabled:opacity-50"
            >
              Calaamadi La keenay
            </button>
          )}
        </div>
      ))}
    </div>
  )
}