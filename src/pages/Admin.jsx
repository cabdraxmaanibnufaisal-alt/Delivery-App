import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import {ErrorMessage} from '../components/ErrorMessage'
import {
  HiOutlinePlusCircle,
  HiOutlinePencilSquare,
  HiOutlineTrash,
  HiOutlinePhoto,
  HiOutlineBuildingStorefront,
  HiOutlineCheck,
  HiOutlineXMark,
} from 'react-icons/hi2'

const BUCKET = 'food-images'
const MAX_SIZE = 2 * 1024 * 1024 // 2MB

function pathFromUrl(url) {
  return url ? url.split(`/${BUCKET}/`)[1] : null
}

export function Admin() {
  const [restaurants, setRestaurants] = useState([])
  const [restaurantId, setRestaurantId] = useState('')
  const [items, setItems] = useState([])
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState('')
  const [editing, setEditing] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadRestaurants() {
      const { data, error } = await supabase.from('restaurants').select('*')
      if (error) setError(error.message)
      else {
        setRestaurants(data || [])
        if (data?.length > 0) setRestaurantId(data[0].id)
      }
      setLoading(false)
    }
    loadRestaurants()
  }, [])

  useEffect(() => {
    if (restaurantId) loadItems()
  }, [restaurantId])

  async function loadItems() {
    const { data, error } = await supabase
      .from('menu_items')
      .select('*')
      .eq('restaurant_id', restaurantId)
      .order('name')
    if (error) setError(error.message)
    else setItems(data || [])
  }

  function resetForm() {
    setName('')
    setPrice('')
    setFile(null)
    setPreview('')
    setEditing(null)
  }

  function handleFile(e) {
    const f = e.target.files[0]
    if (!f) return
    if (!f.type.startsWith('image/')) return setError('Dooro sawir keliya.')
    if (f.size > MAX_SIZE) return setError('Sawirku waa inuu ka yaraado 2MB.')
    setError('')
    setFile(f)
    setPreview(URL.createObjectURL(f))
  }

  async function uploadImage(f) {
    const ext = f.name.split('.').pop().toLowerCase()
    const path = `${crypto.randomUUID()}.${ext}`
    const { error } = await supabase.storage.from(BUCKET).upload(path, f)
    if (error) throw error
    return supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSaving(true)

    try {
      const values = { name: name.trim(), price: Number(price) }
      const oldUrl = editing?.image_url

      if (file) values.image_url = await uploadImage(file)

      const { error } = editing
        ? await supabase.from('menu_items').update(values).eq('id', editing.id)
        : await supabase.from('menu_items').insert({ ...values, restaurant_id: restaurantId })
      if (error) throw error

      if (file && oldUrl) {
        await supabase.storage.from(BUCKET).remove([pathFromUrl(oldUrl)])
      }

      resetForm()
      loadItems()
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  function startEdit(item) {
    setEditing(item)
    setName(item.name)
    setPrice(String(item.price))
    setFile(null)
    setPreview(item.image_url || '')
  }

  async function handleDelete(item) {
    if (!window.confirm('Ma hubtaa inaad tirtirto cuntadan?')) return
    const { error } = await supabase.from('menu_items').delete().eq('id', item.id)
    if (error) return setError(error.message)
    if (item.image_url) {
      await supabase.storage.from(BUCKET).remove([pathFromUrl(item.image_url)])
    }
    if (editing?.id === item.id) resetForm()
    loadItems()
  }

  if (loading) {
    return (
      <div className="mx-auto max-w-md space-y-4 p-5">
        <div className="h-8 w-44 animate-pulse rounded-lg bg-stone-200"></div>
        <div className="h-12 animate-pulse rounded-xl bg-stone-100"></div>
        <div className="h-72 animate-pulse rounded-2xl bg-stone-100"></div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-md p-5 pb-12">
      {/* Madaxa Bogga */}
      <div className="mb-5">
        <h1 className="text-2xl font-extrabold text-stone-900">Maamulka Menu-ga</h1>
        <p className="text-sm text-stone-500">Ku dar, wax ka beddel, ama tirtir cuntada</p>
      </div>

      {/* Doorashada Maqaayadda */}
      <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-xs">
        <label
          htmlFor="restaurant"
          className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-stone-500"
        >
          <HiOutlineBuildingStorefront className="h-4 w-4 text-orange-600" />
          <span>Dooro Maqaayadda</span>
        </label>
        <select
          id="restaurant"
          value={restaurantId}
          onChange={(e) => {
            setRestaurantId(e.target.value)
            resetForm()
          }}
          className="h-11 w-full rounded-xl border border-stone-300 bg-stone-50 px-3 text-sm font-semibold text-stone-800 outline-none transition focus:border-orange-500 focus:bg-white"
        >
          {restaurants.map((r) => (
            <option key={r.id} value={r.id}>
              {r.name}
            </option>
          ))}
        </select>
      </div>

      {/* Foomka Ku-darista iyo Wax-ka-beddelka */}
      <form
        onSubmit={handleSubmit}
        className="mt-5 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm"
      >
        <div className="mb-4 flex items-center gap-2 border-b border-stone-100 pb-3">
          {editing ? (
            <HiOutlinePencilSquare className="h-5 w-5 text-orange-600" />
          ) : (
            <HiOutlinePlusCircle className="h-5 w-5 text-orange-600" />
          )}
          <h2 className="text-base font-bold text-stone-900">
            {editing ? `Wax ka beddel: ${editing.name}` : 'Ku dar cunto cusub'}
          </h2>
        </div>

        <div className="space-y-4">
          <div>
            <label htmlFor="name" className="mb-1.5 block text-sm font-semibold text-stone-700">
              Magaca Cuntada
            </label>
            <input
              id="name"
              placeholder="Tusaale: Bariis iyo Hilib"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="h-11 w-full rounded-xl border border-stone-300 px-3.5 text-sm outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
            />
          </div>

          <div>
            <label htmlFor="price" className="mb-1.5 block text-sm font-semibold text-stone-700">
              Qiimaha ($)
            </label>
            <input
              id="price"
              type="number"
              step="0.01"
              min="0"
              placeholder="0.00"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
              className="h-11 w-full rounded-xl border border-stone-300 px-3.5 text-sm outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
            />
          </div>

          <div>
            <span className="mb-1.5 block text-sm font-semibold text-stone-700">
              Sawirka Cuntada
            </span>
            <label
              htmlFor="image"
              className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-stone-300 bg-stone-50 p-4 transition hover:border-orange-400 hover:bg-orange-50/40"
            >
              <HiOutlinePhoto className="h-7 w-7 text-stone-400" />
              <span className="mt-1 text-xs font-semibold text-stone-600">
                Riix si aad sawir u doorato
              </span>
              <span className="text-[11px] text-stone-400">PNG, JPG ilaa 2MB</span>
              <input
                id="image"
                type="file"
                accept="image/*"
                onChange={handleFile}
                className="hidden"
              />
            </label>

            {preview && (
              <div className="relative mt-3 inline-block">
                <img
                  src={preview}
                  alt="Preview"
                  className="h-28 w-28 rounded-xl border border-stone-200 object-cover shadow-xs"
                />
                <button
                  type="button"
                  onClick={() => {
                    setFile(null)
                    setPreview('')
                  }}
                  title="Ka saar sawirka"
                  className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-red-600 text-white shadow-sm transition hover:bg-red-700"
                >
                  <HiOutlineXMark className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>

        <ErrorMessage message={error} />

        <div className="mt-5 flex gap-2.5">
          <button
            type="submit"
            disabled={saving}
            className="flex h-11 flex-1 items-center justify-center gap-1.5 rounded-xl bg-orange-600 px-4 text-sm font-bold text-white shadow-xs transition hover:bg-orange-700 active:scale-[0.98] disabled:opacity-50"
          >
            <HiOutlineCheck className="h-4 w-4" />
            <span>
              {saving ? 'Waa la kaydinayaa...' : editing ? 'Kaydi isbeddelka' : 'Ku dar Menu-ga'}
            </span>
          </button>

          {editing && (
            <button
              type="button"
              onClick={resetForm}
              className="flex h-11 items-center justify-center gap-1 rounded-xl border border-stone-300 bg-white px-4 text-sm font-semibold text-stone-700 transition hover:bg-stone-50"
            >
              <HiOutlineXMark className="h-4 w-4" />
              <span>Jooji</span>
            </button>
          )}
        </div>
      </form>

      {/* Liiska Cuntada Jirta */}
      <div className="mt-8">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-bold text-stone-900">Cuntada jirta</h2>
          <span className="rounded-full bg-stone-100 px-2.5 py-0.5 text-xs font-bold text-stone-600">
            {items.length} shay
          </span>
        </div>

        {items.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-stone-300 bg-stone-50 p-6 text-center text-sm text-stone-500">
            Weli cunto laguma darin maqaayaddan.
          </div>
        ) : (
          <div className="space-y-3">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-3.5 rounded-2xl border border-stone-200 bg-white p-3 shadow-xs transition hover:shadow-sm"
              >
                {item.image_url ? (
                  <img
                    src={item.image_url}
                    alt={item.name}
                    className="h-16 w-16 flex-none rounded-xl object-cover"
                  />
                ) : (
                  <div className="flex h-16 w-16 flex-none items-center justify-center rounded-xl bg-orange-50 text-orange-300">
                    <HiOutlinePhoto className="h-7 w-7" />
                  </div>
                )}

                <div className="min-w-0 flex-1">
                  <p className="truncate font-bold text-stone-900">{item.name}</p>
                  <p className="mt-0.5 text-sm font-extrabold text-orange-600">
                    ${Number(item.price).toFixed(2)}
                  </p>
                </div>

                <div className="flex gap-1.5">
                  <button
                    onClick={() => startEdit(item)}
                    title="Wax ka beddel"
                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-orange-200 bg-orange-50 text-orange-600 transition hover:bg-orange-100 active:scale-95"
                  >
                    <HiOutlinePencilSquare className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(item)}
                    title="Tirtir"
                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-red-200 bg-red-50 text-red-600 transition hover:bg-red-100 active:scale-95"
                  >
                    <HiOutlineTrash className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
