import { useState } from 'react'
import PropTypes from 'prop-types'
import './EditNameForm.scss'

/**
 * Formulaire de modification du prénom et du nom (maquette edit-user-name.png).
 * Les champs partent des valeurs actuelles ; Cancel ferme sans rien enregistrer.
 * @param {Object} props
 * @param {string} props.firstName - prénom actuel
 * @param {string} props.lastName - nom actuel
 * @param {(firstName: string, lastName: string) => Promise} props.onSave - enregistre, rejette avec un message en cas d'échec
 * @param {() => void} props.onCancel - ferme le formulaire
 */
function EditNameForm({ firstName, lastName, onSave, onCancel }) {
  const [newFirstName, setNewFirstName] = useState(firstName)
  const [newLastName, setNewLastName] = useState(lastName)
  const [error, setError] = useState('')
  const [isSaving, setIsSaving] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    const trimmedFirstName = newFirstName.trim()
    const trimmedLastName = newLastName.trim()

    // L'API accepte un nom vide : on le refuse ici
    if (trimmedFirstName === '' || trimmedLastName === '') {
      setError('Please enter your first name and last name.')
      return
    }

    setError('')
    setIsSaving(true)
    try {
      await onSave(trimmedFirstName, trimmedLastName)
    } catch (error) {
      // onSave rejette avec un message (rejectWithValue), sinon message générique
      setError(
        typeof error === 'string' ? error : 'Unable to save your name. Please try again later.',
      )
      setIsSaving(false)
    }
  }

  return (
    <form className="edit-name-form" onSubmit={handleSubmit} noValidate>
      <div className="edit-name-fields">
        <label htmlFor="first-name" className="sr-only">
          First name
        </label>
        <input
          type="text"
          id="first-name"
          placeholder="First name"
          autoComplete="given-name"
          value={newFirstName}
          onChange={(event) => setNewFirstName(event.target.value)}
        />
        <label htmlFor="last-name" className="sr-only">
          Last name
        </label>
        <input
          type="text"
          id="last-name"
          placeholder="Last name"
          autoComplete="family-name"
          value={newLastName}
          onChange={(event) => setNewLastName(event.target.value)}
        />
      </div>
      {error && (
        <p className="edit-name-error" role="alert">
          {error}
        </p>
      )}
      <div className="edit-name-buttons">
        <button type="submit" className="edit-name-button" disabled={isSaving}>
          {isSaving ? 'Saving...' : 'Save'}
        </button>
        <button
          type="button"
          className="edit-name-button"
          onClick={onCancel}
          disabled={isSaving}
        >
          Cancel
        </button>
      </div>
    </form>
  )
}

EditNameForm.propTypes = {
  firstName: PropTypes.string.isRequired,
  lastName: PropTypes.string.isRequired,
  onSave: PropTypes.func.isRequired,
  onCancel: PropTypes.func.isRequired,
}

export default EditNameForm
