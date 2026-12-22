import { useAuth } from '../context/AuthContext'

export default function Profile() {
  const { user } = useAuth()
  const isAdmin = user?.email === import.meta.env.VITE_ADMIN_EMAIL

  return (
    <div className="mx-auto max-w-md p-5">
      <h1 className="text-3xl font-bold">Profile</h1>

      <div className="mt-4 rounded-2xl border border-orange-100 bg-white p-4">
        <p className="text-sm text-stone-600">Email</p>
        <p className="font-semibold">{user.email}</p>

        <p className="mt-3 text-sm text-stone-600">Doorka</p>
        <p className="font-semibold">{isAdmin ? 'Admin' : 'Macmiil'}</p>

        <p className="mt-3 text-sm text-stone-600">Akoonka la furay</p>
        <p className="font-semibold">{new Date(user.created_at).toLocaleDateString()}</p>
      </div>
    </div>
  )
}