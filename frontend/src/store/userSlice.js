import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { getUserProfile, updateUserProfile } from '../services/userService'
import { login, logout, signOut } from './authSlice'

const SESSION_EXPIRED = 'Your session has expired. Please sign in again.'

/**
 * Charge le profil avec le token du store.
 * Un 401 veut dire que le token est expiré ou invalide : on déconnecte.
 */
export const fetchProfile = createAsyncThunk(
  'user/fetchProfile',
  async (_, { getState, dispatch, rejectWithValue }) => {
    try {
      return await getUserProfile(getState().auth.token)
    } catch (error) {
      if (error.status === 401) {
        dispatch(signOut(SESSION_EXPIRED))
        return rejectWithValue(SESSION_EXPIRED)
      }
      const message =
        error.status === 0
          ? error.message
          : 'Unable to load your profile. Please try again later.'
      return rejectWithValue(message)
    }
  },
  {
    // Pas de second appel si le premier est encore en cours (StrictMode lance les effets deux fois en dev)
    condition: (_, { getState }) => getState().user.status !== 'loading',
  },
)

/**
 * Enregistre le prénom et le nom. Le formulaire gère lui-même l'attente et
 * l'erreur (avec unwrap), le store ne garde que le profil à jour.
 */
export const updateProfile = createAsyncThunk(
  'user/updateProfile',
  async (names, { getState, dispatch, rejectWithValue }) => {
    try {
      return await updateUserProfile(getState().auth.token, names)
    } catch (error) {
      if (error.status === 401) {
        dispatch(signOut(SESSION_EXPIRED))
        return rejectWithValue(SESSION_EXPIRED)
      }
      const message =
        error.status === 0
          ? error.message
          : 'Unable to save your name. Please try again later.'
      return rejectWithValue(message)
    }
  },
)

const initialState = {
  profile: null,
  status: 'idle',
  error: null,
}

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProfile.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchProfile.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.profile = action.payload
      })
      .addCase(fetchProfile.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload
      })
      // On reprend le profil renvoyé par le serveur, la source de vérité
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.profile = action.payload
      })
      // À la déconnexion et à chaque nouvelle connexion, on oublie le profil
      // précédent (une réponse arrivée après la déconnexion ne reste pas affichée)
      .addCase(logout, () => initialState)
      .addCase(login.fulfilled, () => initialState)
  },
})

export default userSlice.reducer
