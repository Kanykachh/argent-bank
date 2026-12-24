import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { loginUser } from '../services/userService'
import { clearToken, readToken, saveToken } from '../services/tokenStorage'

/**
 * Connexion : appelle l'API puis range le token selon "Remember me".
 * createAsyncThunk envoie tout seul les actions pending, fulfilled et rejected.
 */
export const login = createAsyncThunk(
  'auth/login',
  async ({ email, password, remember }, { rejectWithValue }) => {
    try {
      const token = await loginUser(email, password)
      saveToken(token, remember)
      return token
    } catch (error) {
      // L'API répond 400 pour un e-mail inconnu comme pour un mauvais mot de passe
      const message =
        error.status === 400 ? 'Invalid email or password.' : error.message
      return rejectWithValue(message)
    }
  },
)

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
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(login.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.token = action.payload
      })
      .addCase(login.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload
      })
  },
})

export const { logout } = authSlice.actions

/**
 * Déconnexion : efface le token du navigateur puis vide le store.
 * Thunk écrit à la main car le reducer logout ne doit pas toucher au stockage.
 */
export function signOut() {
  return (dispatch) => {
    clearToken()
    dispatch(logout())
  }
}

export default authSlice.reducer
