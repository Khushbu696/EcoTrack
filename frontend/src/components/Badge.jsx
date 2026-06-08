import './Badge.css'

/**
 * Eco Badge component — used in Profile and achievements
 * @param {object} badge - { id, name, icon, description, earned }
 * @param {string} size - 'sm' | 'md' | 'lg'
 */
function Badge({ badge, size = 'md' }) {
  return (
    <div
      className={`eco-badge eco-badge-${size} ${badge.earned ? 'earned' : 'locked'}`}
      title={badge.description}
    >
      <div className="eco-badge-icon">
        {badge.earned ? badge.icon : '🔒'}
      </div>
      <div className="eco-badge-name">{badge.name}</div>
      {size !== 'sm' && (
        <div className="eco-badge-desc">{badge.description}</div>
      )}
    </div>
  )
}

export default Badge
