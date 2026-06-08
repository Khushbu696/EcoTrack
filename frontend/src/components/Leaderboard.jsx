import './Leaderboard.css'

/**
 * Leaderboard component — shows ranked users
 * @param {Array} users - Array of user objects with rank, name, points, etc.
 * @param {number} limit - Max entries to show
 */
function Leaderboard({ users = [], limit = 8 }) {
  const displayed = users.slice(0, limit)

  const rankMedal = (rank) => {
    if (rank === 1) return '🥇'
    if (rank === 2) return '🥈'
    if (rank === 3) return '🥉'
    return rank
  }

  return (
    <div className="leaderboard">
      {/* Header */}
      <div className="leaderboard-header">
        <span>Rank</span>
        <span>Player</span>
        <span>Points</span>
        <span>Change</span>
      </div>

      {/* Entries */}
      <ul className="leaderboard-list">
        {displayed.map((user) => (
          <li
            key={user.rank}
            className={`leaderboard-item ${user.isCurrentUser ? 'current-user' : ''} ${
              user.rank <= 3 ? 'top-three' : ''
            }`}
          >
            {/* Rank */}
            <span className="lb-rank">{rankMedal(user.rank)}</span>

            {/* Player */}
            <div className="lb-player">
              <div className="lb-avatar">{user.avatar}</div>
              <div className="lb-info">
                <div className="lb-name">
                  {user.name}
                  {user.isCurrentUser && (
                    <span className="lb-you-badge">You</span>
                  )}
                </div>
                <div className="lb-level">{user.level}</div>
              </div>
            </div>

            {/* Points */}
            <span className="lb-points">
              ⚡ {user.points.toLocaleString()}
            </span>

            {/* Change */}
            <span
              className={`lb-change ${
                user.change > 0
                  ? 'up'
                  : user.change < 0
                  ? 'down'
                  : 'same'
              }`}
            >
              {user.change > 0 ? `▲ ${user.change}` : user.change < 0 ? `▼ ${Math.abs(user.change)}` : '—'}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Leaderboard
