import { createSlice } from '@reduxjs/toolkit'
import { readToken } from '../services/tokenStorage'

// Au démarrage, on reprend le token enregistré : un rechargement de page
// ne déconnecte pas l'utilisateur
const initialState = {
  token: readToken(),
  status: 'idle',
  error: null,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout(state) {
      state.token = null
      state.status = 'idle'
      state.error = null
    },
  },
})

export const { logout } = authSlice.actions
export default authSlice.reducer
