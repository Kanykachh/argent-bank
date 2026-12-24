import { Outlet } from 'react-router'
import Header from './Header'
import Footer from './Footer'

/**
 * Structure commune à toutes les pages : en-tête, contenu de la page, pied de page.
 */
function Layout() {
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  )
}

export default Layout
