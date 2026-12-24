import { Link } from 'react-router'
import './NotFound.scss'

/**
 * Page affichée pour une adresse qui n'existe pas.
 */
function NotFound() {
  return (
    <main className="main bg-dark">
      <section className="not-found">
        <h1 className="not-found-title">404</h1>
        <p>Sorry, the page you are looking for does not exist.</p>
        <Link className="not-found-link" to="/">
          Back to home page
        </Link>
      </section>
    </main>
  )
}

export default NotFound
