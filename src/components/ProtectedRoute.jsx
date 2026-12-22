import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export  function ProtectedRoute({ children }) {
  const { user, loading } = useAuth()

  if (loading) return <p className="p-5">Waa la soo rarayaa...</p>
  if (!user) return <Navigate to="/auth" replace />

  return children
}