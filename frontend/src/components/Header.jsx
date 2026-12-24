import { Link } from 'react-router'
import { useDispatch, useSelector } from 'react-redux'
import { signOut } from '../store/authSlice'
import logo from '../assets/img/argentBankLogo.png'
import './Header.scss'

/**
 * Barre de navigation : logo vers l'accueil, puis "Sign In" si personne
 * n'est connecté, "Sign Out" sinon.
 */
function Header() {
  const token = useSelector((state) => state.auth.token)
  const dispatch = useDispatch()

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
          // Le lien ramène à l'accueil, le clic vide la session
          <Link
            className="main-nav-item"
            to="/"
            onClick={() => dispatch(signOut())}
          >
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
