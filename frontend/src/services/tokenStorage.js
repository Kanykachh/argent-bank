// Clé sous laquelle le token est rangé dans le navigateur
const TOKEN_KEY = 'argentBankToken'

/**
 * Range le token : localStorage si "Remember me" est cochée (gardé après
 * la fermeture du navigateur), sinon sessionStorage (effacé à la fermeture).
 * @param {string} token
 * @param {boolean} remember
 */
export function saveToken(token, remember) {
  clearToken()
  const storage = remember ? localStorage : sessionStorage
  storage.setItem(TOKEN_KEY, token)
}

/**
 * Relit le token enregistré, ou null s'il n'y en a pas.
 * @returns {string|null}
 */
export function readToken() {
  return localStorage.getItem(TOKEN_KEY) ?? sessionStorage.getItem(TOKEN_KEY)
}

/** Supprime le token des deux stockages. */
export function clearToken() {
  localStorage.removeItem(TOKEN_KEY)
  sessionStorage.removeItem(TOKEN_KEY)
}
