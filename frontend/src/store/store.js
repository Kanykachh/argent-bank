import { configureStore } from '@reduxjs/toolkit'
import authReducer from './authSlice'
import userReducer from './userSlice'

/** Store Redux : auth (connexion) et user (profil). */
export const store = configureStore({
  reducer: {
    auth: authReducer,
    user: userReducer,
  },
})
