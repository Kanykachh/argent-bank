import PropTypes from 'prop-types'
import './Account.scss'

/**
 * Carte d'un compte bancaire sur la page profil.
 * @param {Object} props
 * @param {string} props.title - nom et numéro du compte
 * @param {string} props.amount - solde déjà formaté
 * @param {string} props.description - type de solde
 */
function Account({ title, amount, description }) {
  return (
    <section className="account">
      <div className="account-content-wrapper">
        <h3 className="account-title">{title}</h3>
        <p className="account-amount">{amount}</p>
        <p className="account-amount-description">{description}</p>
      </div>
      <div className="account-content-wrapper cta">
        {/* La page des transactions n'est pas à réaliser dans cette phase */}
        <button type="button" className="transaction-button">
          View transactions
        </button>
      </div>
    </section>
  )
}

Account.propTypes = {
  title: PropTypes.string.isRequired,
  amount: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
}

export default Account
