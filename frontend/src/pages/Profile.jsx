import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Account from '../components/Account'
import EditNameForm from '../components/EditNameForm'
import { updateProfile } from '../store/userSlice'
import './Profile.scss'

// Comptes affichés en dur, repris de designs/user.html (pas de route API pour les comptes)
const ACCOUNTS = [
  {
    title: 'Argent Bank Checking (x8349)',
    amount: '$2,082.79',
    description: 'Available Balance',
  },
  {
    title: 'Argent Bank Savings (x6712)',
    amount: '$10,928.42',
    description: 'Available Balance',
  },
  {
    title: 'Argent Bank Credit Card (x8349)',
    amount: '$184.30',
    description: 'Current Balance',
  },
]

/**
 * Page profil de l'utilisateur connecté : message d'accueil, modification
 * du nom et comptes.
 */
function Profile() {
  const profile = useSelector((state) => state.user.profile)
  const error = useSelector((state) => state.user.error)
  const dispatch = useDispatch()
  const [isEditing, setIsEditing] = useState(false)

  async function handleSave(firstName, lastName) {
    // unwrap() relance le message d'erreur, affiché par le formulaire
    await dispatch(updateProfile({ firstName, lastName })).unwrap()
    setIsEditing(false)
  }

  return (
    <main className="main bg-dark">
      <div className="header">
        <h1>
          Welcome back
          {profile && !isEditing && (
            <>
              <br />
              {profile.firstName} {profile.lastName}!
            </>
          )}
        </h1>
        {error && (
          <p className="profile-error" role="alert">
            {error}
          </p>
        )}
        {isEditing ? (
          <EditNameForm
            firstName={profile.firstName}
            lastName={profile.lastName}
            onSave={handleSave}
            onCancel={() => setIsEditing(false)}
          />
        ) : (
          <button
            type="button"
            className="edit-button"
            onClick={() => setIsEditing(true)}
            disabled={!profile}
          >
            Edit Name
          </button>
        )}
      </div>
      <h2 className="sr-only">Accounts</h2>
      {ACCOUNTS.map((account) => (
        <Account key={account.title} {...account} />
      ))}
    </main>
  )
}

export default Profile
