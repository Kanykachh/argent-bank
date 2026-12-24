import PropTypes from 'prop-types'
import './FeatureItem.scss'

/**
 * Un des trois arguments de la page d'accueil : icône, titre et texte.
 * @param {Object} props
 * @param {string} props.icon - image importée
 * @param {string} props.iconAlt - texte alternatif de l'icône
 * @param {string} props.title - titre de l'argument
 * @param {string} props.text - texte de l'argument
 */
function FeatureItem({ icon, iconAlt, title, text }) {
  return (
    <div className="feature-item">
      <img src={icon} alt={iconAlt} className="feature-icon" />
      <h3 className="feature-item-title">{title}</h3>
      <p>{text}</p>
    </div>
  )
}

FeatureItem.propTypes = {
  icon: PropTypes.string.isRequired,
  iconAlt: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  text: PropTypes.string.isRequired,
}

export default FeatureItem
