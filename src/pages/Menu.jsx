import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useCart } from '../context/CartContext'
import{ MenuItem} from '../components/MenuItem'

import {ErrorMessage} from '../components/ErrorMessage'

export default function Menu() {
  const { id } = useParams()
  const { addItem, count } = useCart()
  const [restaurant, setRestaurant] = useState(null)
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function load() {
      const [r, m] = await Promise.all([
        supabase.from('restaurants').select('*').eq('id', id).single(),
        supabase.from('menu_items').select('*').eq('restaurant_id', id).order('name'),
      ])
      if (r.error || m.error) setError((r.error || m.error).message)
      else {
        setRestaurant(r.data)
        setItems(m.data)
      }
      setLoading(false)
    }
    load()
  }, [id])

 

  return (
    <div className="mx-auto max-w-md p-5">
      <Link to="/" className="text-sm font-semibold text-orange-700">
        Dib u noqo
      </Link>

      <ErrorMessage message={error} />

      {restaurant && (
        <>
          <h1 className="mt-3 text-3xl font-bold">{restaurant.name}</h1>
          <p className="text-stone-600">{restaurant.description}</p>
        </>
      )}

      {!error && items.length === 0 && (
        <p className="mt-4 text-stone-600">Weli cunto lama darin.</p>
      )}

      {items.map((item) => (
        <MenuItem key={item.id} item={item} onAdd={addItem} />
      ))}

      {count > 0 && (
        <Link
          to="/cart"
          className="mt-6 block rounded-xl bg-orange-700 p-3 text-center font-semibold text-white"
        >
          Arag Cart ({count} alaab)
        </Link>
      )}
    </div>
  )
}