import { request } from './apiClient'

/**
 * Connecte l'utilisateur et renvoie son token.
 * @param {string} email
 * @param {string} password
 * @returns {Promise<string>}
 */
export async function loginUser(email, password) {
  const body = await request('/user/login', {
    method: 'POST',
    body: { email, password },
  })
  return body.token
}

/**
 * Récupère le profil de l'utilisateur connecté.
 * L'API lit le profil avec POST (et non GET) : on suit sa documentation.
 * @param {string} token
 * @returns {Promise<{id: string, email: string, firstName: string, lastName: string}>}
 */
export function getUserProfile(token) {
  return request('/user/profile', { method: 'POST', token })
}

/**
 * Enregistre le nouveau prénom et le nouveau nom, et renvoie le profil à jour.
 * @param {string} token
 * @param {{firstName: string, lastName: string}} names
 * @returns {Promise<{id: string, email: string, firstName: string, lastName: string}>}
 */
export function updateUserProfile(token, { firstName, lastName }) {
  return request('/user/profile', {
    method: 'PUT',
    token,
    body: { firstName, lastName },
  })
}
