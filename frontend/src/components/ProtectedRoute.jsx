import { useSelector } from 'react-redux'
import { Navigate, Outlet } from 'react-router'

/**
 * Laisse passer vers les pages enfants seulement si l'utilisateur est connecté,
 * sinon redirige vers la page de connexion.
 */
function ProtectedRoute() {
  const token = useSelector((state) => state.auth.token)

  if (!token) {
    // replace : la page protégée n'est pas gardée dans l'historique
    return <Navigate to="/login" replace />
  }
  return <Outlet />
}

export default ProtectedRoute
