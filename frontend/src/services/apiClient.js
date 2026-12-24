const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3001/api/v1'

/**
 * Crée une erreur qui garde le code HTTP, pour pouvoir réagir à un 401 par exemple.
 * @param {string} message
 * @param {number} status - 0 si le serveur n'a pas répondu
 */
function createApiError(message, status) {
  const error = new Error(message)
  error.status = status
  return error
}

/**
 * Envoie une requête à l'API Argent Bank et renvoie le contenu de "body".
 * Toutes les réponses de l'API ont la forme { status, message, body }.
 * @param {string} path - route, par exemple "/user/login"
 * @param {Object} [options]
 * @param {string} [options.method] - méthode HTTP (GET par défaut)
 * @param {Object} [options.body] - données envoyées en JSON
 * @param {string} [options.token] - token JWT pour les routes protégées
 * @returns {Promise<Object>}
 */
export async function request(path, { method = 'GET', body, token } = {}) {
  const headers = { 'Content-Type': 'application/json' }
  if (token) {
    headers.Authorization = `Bearer ${token}`
  }

  let response
  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    })
  } catch {
    // fetch ne rejette que si le serveur est injoignable
    throw createApiError('Unable to reach the server. Please try again later.', 0)
  }

  const json = await response.json().catch(() => null)

  // fetch ne rejette pas sur un 400 ou un 401 : il faut tester response.ok
  if (!response.ok) {
    throw createApiError(json?.message ?? `Error ${response.status}`, response.status)
  }
  if (!json) {
    throw createApiError('Unexpected server response. Please try again later.', response.status)
  }
  return json.body
}
