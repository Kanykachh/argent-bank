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
