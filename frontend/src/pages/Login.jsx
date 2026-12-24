import { useState } from 'react'
import './Login.scss'

/**
 * Page de connexion : formulaire e-mail, mot de passe et "Remember me".
 */
function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(false)
  const [formError, setFormError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    // L'API ne vérifie pas les champs vides : on le fait ici
    if (email.trim() === '' || password === '') {
      setFormError('Please enter your email and password.')
      return
    }
    setFormError('')
  }

  return (
    <main className="main bg-dark">
      <section className="sign-in-content">
        <i className="fa fa-user-circle sign-in-icon"></i>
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
          {formError && (
            <p className="sign-in-error" role="alert">
              {formError}
            </p>
          )}
          <button type="submit" className="sign-in-button">
            Sign In
          </button>
        </form>
      </section>
    </main>
  )
}

export default Login
