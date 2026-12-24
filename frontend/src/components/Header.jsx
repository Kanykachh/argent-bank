import { Link } from 'react-router'
import { useSelector } from 'react-redux'
import logo from '../assets/img/argentBankLogo.png'
import './Header.scss'

/**
 * Barre de navigation : logo vers l'accueil, puis "Sign In" si personne
 * n'est connecté, "Sign Out" sinon.
 */
function Header() {
  const token = useSelector((state) => state.auth.token)

  return (
    <nav className="main-nav">
      <Link className="main-nav-logo" to="/">
        <img
          className="main-nav-logo-image"
          src={logo}
          alt="Argent Bank Logo"
        />
        <h1 className="sr-only">Argent Bank</h1>
      </Link>
      <div>
        {token ? (
          <Link className="main-nav-item" to="/">
            <i className="fa fa-sign-out"></i> Sign Out
          </Link>
        ) : (
          <Link className="main-nav-item" to="/login">
            <i className="fa fa-user-circle"></i> Sign In
          </Link>
        )}
      </div>
    </nav>
  )
}

export default Header
