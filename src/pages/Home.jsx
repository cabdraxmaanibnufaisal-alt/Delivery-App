import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import ResturantCard from '../components/ResturantCard'

import {ErrorMessage} from '../components/ErrorMessage'

export default function Home() {
  const [restaurants, setRestaurants] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function load() {
      const { data, error } = await supabase.from('restaurants').select('*')
      if (error) setError(error.message)
      else setRestaurants(data || [])
      setLoading(false)
    }
    load()
  }, [])

 

  return (
    <div className="mx-auto max-w-md p-5">
      <h1 className="text-3xl font-bold leading-tight">Maxaad cunaysaa maanta?</h1>
      <ErrorMessage message={error} />
      {!error && restaurants.length === 0 && (
        <p className="mt-4 text-stone-600">Weli maqaayad lama darin.</p>
      )}
      {restaurants.map((r) => (
        <ResturantCard key={r.id} restaurant={r} />
      ))}
    </div>
  )
}
