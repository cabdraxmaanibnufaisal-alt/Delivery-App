import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import CartItem from '../components/CartItem'
import {ErrorMessage} from '../components/ErrorMessage'

export default function Cart() {
  const { user } = useAuth()
  const { items, total, removeItem, clearCart } = useCart()
  const navigate = useNavigate()
  const [address, setAddress] = useState('')
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  async function placeOrder() {
    if (!user) return navigate('/auth')
    setError('')
    setSaving(true)

    const { error } = await supabase.from('orders').insert({
      user_id: user.id,
      items,
      total,
      address: address.trim(),
    })

    setSaving(false)
    if (error) return setError(error.message)

    clearCart()
    navigate('/orders')
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-md p-5">
        <h1 className="text-3xl font-bold">Cart</h1>
        <p className="mt-3">Cart-kaagu waa madhan yahay.</p>
        <Link to="/" className="mt-2 inline-block font-semibold text-orange-700">
          Dib u noqo
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-md p-5">
      <h1 className="text-3xl font-bold">Cart</h1>

      {items.map((i) => (
        <CartItem key={i.id} item={i} onRemove={removeItem} />
      ))}

      <label htmlFor="address" className="mb-1.5 mt-4 block text-sm font-semibold">
        Cinwaanka
      </label>
      <input
        id="address"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
        placeholder="Degmo, jidka, guriga"
        className="h-12 w-full rounded-xl border border-stone-300 bg-white px-3.5"
      />

      <p className="mt-6 flex justify-between text-lg font-bold">
        <span>Wadarta</span>
        <span>${total.toFixed(2)}</span>
      </p>

      <ErrorMessage message={error} />

      <button
        onClick={placeOrder}
        disabled={!address.trim() || saving}
        className="mt-4 h-12 w-full rounded-xl bg-orange-700 font-semibold text-white disabled:opacity-50"
      >
        {saving ? 'Waa la dirayaa...' : 'Xaqiiji dalabka'}
      </button>
    </div>
  )
}