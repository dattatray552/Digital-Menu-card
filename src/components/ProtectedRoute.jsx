import { Navigate } from 'react-router-dom'

export default function ProtectedRoute({ children }) {
  const isAdmin = sessionStorage.getItem('dmp_admin') === 'true'
  if (!isAdmin) return <Navigate to="/login" replace />
  return children
}

