import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Outlet } from 'react-router'
import { fetchProfile } from '../store/userSlice'
import Header from './Header'
import Footer from './Footer'

/**
 * Structure commune à toutes les pages : en-tête, contenu de la page, pied de page.
 * Charge aussi le profil dès qu'un token est présent, car l'en-tête affiche
 * le prénom sur toutes les pages.
 */
function Layout() {
  const token = useSelector((state) => state.auth.token)
  const profile = useSelector((state) => state.user.profile)
  const dispatch = useDispatch()

  useEffect(() => {
    if (token && !profile) {
      dispatch(fetchProfile())
    }
  }, [token, profile, dispatch])

  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  )
}

export default Layout
