import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import {ErrorMessage} from '../components/ErrorMessage'

export default function Orders() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function load() {
      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false })
      if (error) setError(error.message)
      else setOrders(data || [])
      setLoading(false)
    }
    load()
  }, [])

  // Midabka xaaladda dalabka (Status Badge)
  const getStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
      case 'delivered':
      case 'completed':
        return 'bg-emerald-100 text-emerald-700 border-emerald-200'
      case 'pending':
        return 'bg-amber-100 text-amber-700 border-amber-200'
      case 'cancelled':
        return 'bg-red-100 text-red-700 border-red-200'
      default:
        return 'bg-stone-100 text-stone-700 border-stone-200'
    }
  }

  if (loading) {
    return (
      <div className="mx-auto max-w-md p-5 space-y-4">
        <div className="h-8 w-40 animate-pulse rounded-lg bg-stone-200"></div>
        {[1, 2, 3].map((n) => (
          <div key={n} className="h-28 animate-pulse rounded-2xl bg-stone-100"></div>
        ))}
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-md p-5">
      {/* Madaxa Bogga */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-stone-900">Dalabyadayda</h1>
          <p className="text-sm text-stone-500">La soco xaaladda dalabyadaadii hore</p>
        </div>
        {orders.length > 0 && (
          <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-orange-600">
            {orders.length} Dalab
          </span>
        )}
      </div>

      <ErrorMessage message={error} />

      {/* Haddii aan dalab jirin */}
      {!error && orders.length === 0 && (
        <div className="mt-10 rounded-2xl border border-dashed border-stone-300 bg-stone-50 p-8 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-orange-100 text-2xl">
            🛍️
          </div>
          <h3 className="text-base font-bold text-stone-800">Weli dalab ma samaysan</h3>
          <p className="mt-1 text-sm text-stone-500">
            Markaad cunto dalbato, halkan ayaad ka arki doontaa faahfaahinta.
          </p>
        </div>
      )}

      {/* Liiska Dalabyada */}
      <div className="space-y-4">
        {orders.map((o) => (
          <div
            key={o.id}
            className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm transition hover:shadow-md"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-stone-400">
                  Dalabka
                </p>
                <p className="text-base font-bold text-stone-900">
                  #{String(o.id).slice(0, 8)}
                </p>
              </div>

              <span
                className={`rounded-full border px-3 py-1 text-xs font-semibold capitalize ${getStatusStyle(
                  o.status
                )}`}
              >
                {o.status || 'Pending'}
              </span>
            </div>

            <div className="my-3 border-t border-stone-100"></div>

            <div className="flex items-center justify-between text-sm">
              <span className="text-stone-500">
                {o.created_at
                  ? new Date(o.created_at).toLocaleDateString('so-SO', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })
                  : 'Maanta'}
              </span>
              <span className="text-base font-extrabold text-orange-600">
                ${Number(o.total || 0).toFixed(2)}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
