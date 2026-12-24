import { Link, useNavigate } from 'react-router'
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
  const navigate = useNavigate()

  function handleSignOut() {
    // On quitte d'abord la page : depuis /profile, la route protégée
    // renverrait sinon vers /login au lieu de l'accueil
    navigate('/')
    dispatch(signOut())
  }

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
                <i className="fa fa-user-circle" aria-hidden="true"></i> {profile.firstName}
              </Link>
            )}
            <button
              type="button"
              className="main-nav-item main-nav-button"
              onClick={handleSignOut}
            >
              <i className="fa fa-sign-out" aria-hidden="true"></i> Sign Out
            </button>
          </>
        ) : (
          <Link className="main-nav-item" to="/login">
            <i className="fa fa-user-circle" aria-hidden="true"></i> Sign In
          </Link>
        )}
      </div>
    </nav>
  )
}

export default Header
