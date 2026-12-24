import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router'
import { login } from '../store/authSlice'
import './Login.scss'

/**
 * Page de connexion : formulaire e-mail, mot de passe et "Remember me".
 */
function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(false)
  const [formError, setFormError] = useState('')
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const isLoading = useSelector((state) => state.auth.status === 'loading')
  // Erreur de connexion ou session expirée, rangée dans le store par authSlice
  const authError = useSelector((state) => state.auth.error)

  async function handleSubmit(event) {
    event.preventDefault()

    // L'API ne vérifie pas les champs vides : on le fait ici
    if (email.trim() === '' || password === '') {
      setFormError('Please enter your email and password.')
      return
    }
    setFormError('')

    try {
      // unwrap() lance une erreur si la connexion échoue : on reste alors sur la page
      await dispatch(login({ email: email.trim(), password, remember })).unwrap()
      navigate('/profile')
    } catch {
      // Le message est déjà dans le store (login.rejected) et affiché sous le formulaire
    }
  }

  return (
    <main className="main bg-dark">
      <section className="sign-in-content">
        <i className="fa fa-user-circle sign-in-icon" aria-hidden="true"></i>
        <h1>Sign In</h1>
        <form onSubmit={handleSubmit} noValidate>
          <div className="input-wrapper">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </div>
          <div className="input-wrapper">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </div>
          <div className="input-remember">
            <input
              type="checkbox"
              id="remember-me"
              checked={remember}
              onChange={(event) => setRemember(event.target.checked)}
            />
            <label htmlFor="remember-me">Remember me</label>
          </div>
          {(formError || authError) && (
            <p className="sign-in-error" role="alert">
              {formError || authError}
            </p>
          )}
          <button
            type="submit"
            className="sign-in-button"
            disabled={isLoading}
          >
            {isLoading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
      </section>
    </main>
  )
}

export default Login
