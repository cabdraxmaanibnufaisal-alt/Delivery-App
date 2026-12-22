import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import {ErrorMessage} from '../components/ErrorMessage'

export default function Auth() {
  const { signIn, signUp } = useAuth()
  const navigate = useNavigate()
  const [mode, setMode] = useState('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [saving, setSaving] = useState(false)

  function changeMode(next) {
    setMode(next)
    setError('')
    setMessage('')
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setMessage('')
    setSaving(true)

    if (mode === 'login') {
      const { error } = await signIn(email.trim(), password)
      setSaving(false)
      if (error) return setError(error.message)
      return navigate('/')
    }

    const { data, error } = await signUp(email.trim(), password)
    setSaving(false)
    if (error) return setError(error.message)

    // Haddii Confirm email shid yahay, session ma jiro ilaa email-ka la xaqiijiyo
    if (!data.session) {
      setMessage('Hubi email-kaaga oo guji link-ga xaqiijinta, kadibna Gal.')
      return
    }
    navigate('/')
  }

  const tab = (active) =>
    `rounded-full px-4 py-2 text-sm font-semibold ${
      active ? 'bg-orange-700 text-white' : 'border border-stone-300 bg-white'
    }`

  return (
    <div className="mx-auto max-w-md p-5">
      <h1 className="mb-4 text-3xl font-bold">Soo dhawow</h1>

      <div className="flex gap-2">
        <button type="button" onClick={() => changeMode('login')} className={tab(mode === 'login')}>
          Gal
        </button>
        <button type="button" onClick={() => changeMode('signup')} className={tab(mode === 'signup')}>
          Diiwaangeli
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        <label htmlFor="email" className="mb-1.5 mt-4 block text-sm font-semibold">
          Email
        </label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="h-12 w-full rounded-xl border border-stone-300 bg-white px-3.5"
        />

        <label htmlFor="password" className="mb-1.5 mt-4 block text-sm font-semibold">
          Password
        </label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          minLength={6}
          className="h-12 w-full rounded-xl border border-stone-300 bg-white px-3.5"
        />

        <ErrorMessage message={error} />
        {message && <p className="mt-3 text-green-800">{message}</p>}

        <button
          type="submit"
          disabled={saving}
          className="mt-6 h-12 w-full rounded-xl bg-orange-700 font-semibold text-white disabled:opacity-50"
        >
          {saving ? 'Fadlan sug...' : mode === 'login' ? 'Gal' : 'Diiwaangeli'}
        </button>
      </form>
    </div>
  )
}