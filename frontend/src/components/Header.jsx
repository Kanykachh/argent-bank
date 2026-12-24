import { Link } from 'react-router'
import { useDispatch, useSelector } from 'react-redux'
import { signOut } from '../store/authSlice'
import logo from '../assets/img/argentBankLogo.png'
import './Header.scss'

/**
 * Barre de navigation : logo vers l'accueil, puis "Sign In" si personne
 * n'est connecté, sinon le prénom (lien vers le profil) et "Sign Out".
 */
function Header() {
  const token = useSelector((state) => state.auth.token)
  const profile = useSelector((state) => state.user.profile)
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
          <>
            {profile && (
              <Link className="main-nav-item" to="/profile">
                <i className="fa fa-user-circle"></i> {profile.firstName}
              </Link>
            )}
            {/* Le lien ramène à l'accueil, le clic vide la session */}
            <Link
              className="main-nav-item"
              to="/"
              onClick={() => dispatch(signOut())}
            >
              <i className="fa fa-sign-out"></i> Sign Out
            </Link>
          </>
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
