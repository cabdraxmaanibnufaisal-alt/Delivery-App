import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import {ErrorMessage} from '../components/ErrorMessage'


const BUCKET = 'food-images'
const MAX_SIZE = 2 * 1024 * 1024 // 2MB

function pathFromUrl(url) {
  return url ? url.split(`/${BUCKET}/`)[1] : null
}

export default function AdminRestaurants() {
  const [restaurants, setRestaurants] = useState([])
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState('')
  const [editing, setEditing] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    loadRestaurants()
  }, [])

  async function loadRestaurants() {
    const { data, error } = await supabase.from('restaurants').select('*').order('name')
    if (error) setError(error.message)
    else setRestaurants(data)
    setLoading(false)
  }

  function resetForm() {
    setName('')
    setDescription('')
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
      const values = { name: name.trim(), description: description.trim() }
      const oldUrl = editing?.image_url

      if (file) values.image_url = await uploadImage(file)

      const { error } = editing
        ? await supabase.from('restaurants').update(values).eq('id', editing.id)
        : await supabase.from('restaurants').insert(values)
      if (error) throw error

      if (file && oldUrl) {
        await supabase.storage.from(BUCKET).remove([pathFromUrl(oldUrl)])
      }

      resetForm()
      loadRestaurants()
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  function startEdit(r) {
    setEditing(r)
    setName(r.name)
    setDescription(r.description || '')
    setFile(null)
    setPreview(r.image_url || '')
  }

  async function handleDelete(r) {
    if (!window.confirm(`Ma hubtaa inaad tirtirto ${r.name}? Cuntadeeda oo dhan waa la tirtirayaa.`)) return
    const { error } = await supabase.from('restaurants').delete().eq('id', r.id)
    if (error) return setError(error.message)
    if (r.image_url) {
      await supabase.storage.from(BUCKET).remove([pathFromUrl(r.image_url)])
    }
    if (editing?.id === r.id) resetForm()
    loadRestaurants()
  }

 

  return (
    <div className="mx-auto max-w-md p-5">
      <Link to="/profile" className="text-sm font-semibold text-orange-700">
        Dib u noqo
      </Link>
      <h1 className="mt-3 text-3xl font-bold">Admin: Maqaayadaha</h1>

      <form onSubmit={handleSubmit} className="mt-4 rounded-2xl border border-orange-100 bg-white p-4">
        <h2 className="font-semibold">{editing ? 'Update maqaayad' : 'Ku dar maqaayad cusub'}</h2>

        <label htmlFor="name" className="mb-1.5 mt-3 block text-sm font-semibold">Magaca</label>
        <input
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="h-12 w-full rounded-xl border border-stone-300 px-3.5"
        />

        <label htmlFor="description" className="mb-1.5 mt-3 block text-sm font-semibold">Sharaxaad</label>
        <input
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Tusaale: Cunto Soomaali ah"
          className="h-12 w-full rounded-xl border border-stone-300 px-3.5"
        />

        <label htmlFor="image" className="mb-1.5 mt-3 block text-sm font-semibold">Sawirka</label>
        <input id="image" type="file" accept="image/*" onChange={handleFile} className="w-full text-sm" />
        {preview && (
          <img src={preview} alt="Preview" className="mt-3 h-32 w-32 rounded-xl object-cover" />
        )}

        <ErrorMessage message={error} />

        <div className="mt-4 flex gap-2">
          <button
            type="submit"
            disabled={saving}
            className="h-12 flex-1 rounded-xl bg-orange-700 font-semibold text-white disabled:opacity-50"
          >
            {saving ? 'Waa la kaydinayaa...' : editing ? 'Kaydi isbeddelka' : 'Ku dar'}
          </button>
          {editing && (
            <button
              type="button"
              onClick={resetForm}
              className="h-12 rounded-xl border border-stone-300 px-4 font-semibold"
            >
              Jooji
            </button>
          )}
        </div>
      </form>

      <h2 className="mt-6 text-lg font-semibold">Maqaayadaha jira</h2>
      {restaurants.length === 0 && <p className="mt-2 text-stone-600">Weli maqaayad lama darin.</p>}
      {restaurants.map((r) => (
        <div
          key={r.id}
          className="mt-3 flex items-center gap-3 rounded-2xl border border-orange-100 bg-white p-3"
        >
          {r.image_url ? (
            <img src={r.image_url} alt={r.name} className="h-14 w-14 flex-none rounded-xl object-cover" />
          ) : (
            <div className="h-14 w-14 flex-none rounded-xl bg-orange-100" />
          )}
          <div className="flex-1">
            <p className="font-semibold">{r.name}</p>
            <p className="text-sm text-stone-600">{r.description}</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => startEdit(r)}
              className="h-11 rounded-xl border border-orange-700 px-3 text-sm font-semibold text-orange-700"
            >
              Edit
            </button>
            <button
              onClick={() => handleDelete(r)}
              className="h-11 rounded-xl border border-red-700 px-3 text-sm font-semibold text-red-700"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}