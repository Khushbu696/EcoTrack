import { useApp } from '../context/AppContext'
import ProgressBar from '../components/ProgressBar'
import Leaderboard from '../components/Leaderboard'
import { mockLeaderboard } from '../data/mockData'
import './Challenges.css'

function Challenges() {
  const { state, joinChallenge, leaveChallenge } = useApp()
  const { challenges } = state

  const featured = challenges.filter(c => c.featured)
  const available = challenges.filter(c => !c.featured)

  return (
    <div className="page-content">
      <div className="page-header">
        <h1>Challenges 🏆</h1>
        <p>Join community challenges to earn massive points and badges.</p>
      </div>

      <div className="challenges-layout">
        <div className="challenges-main">
          {/* Featured Challenges */}
          <section className="mb-2xl">
            <h2 className="section-title">Featured This Month</h2>
            <div className="featured-challenges">
              {featured.map(challenge => (
                <div key={challenge.id} className={`challenge-card featured ${challenge.joined ? 'joined' : ''}`}>
                  <div className="challenge-icon">{challenge.icon}</div>
                  <div className="challenge-info">
                    <div className="challenge-badges">
                      <span className="tag">{challenge.difficulty}</span>
                      <span className="tag points">+{challenge.points} pts</span>
                    </div>
                    <h3>{challenge.title}</h3>
                    <p>{challenge.description}</p>
                    
                    <div className="challenge-meta">
                      <span>👥 {challenge.participants} joined</span>
                      <span>⏱️ {challenge.duration}</span>
                    </div>

                    {challenge.joined && (
                      <div className="mt-sm">
                        <ProgressBar value={challenge.progress} max={100} label="Your Progress" color="blue" size="sm"/>
                      </div>
                    )}
                  </div>
                  
                  <div className="challenge-action">
                    {challenge.joined ? (
                      <button className="btn btn-secondary w-full" onClick={() => leaveChallenge(challenge.id)}>
                        Leave
                      </button>
                    ) : (
                      <button className="btn btn-primary w-full" onClick={() => joinChallenge(challenge.id)}>
                        Join Challenge
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* All Challenges */}
          <section>
            <h2 className="section-title">More Challenges</h2>
            <div className="grid-2">
              {available.map(challenge => (
                <div key={challenge.id} className="card challenge-card-small">
                  <div className="challenge-header-small">
                    <span className="challenge-icon-small">{challenge.icon}</span>
                    <span className="points-badge">+{challenge.points}</span>
                  </div>
                  <h4>{challenge.title}</h4>
                  <div className="challenge-meta-small">
                    <span>👥 {challenge.participants}</span>
                    <span>⏱️ {challenge.duration}</span>
                  </div>
                  {challenge.joined ? (
                    <button className="btn btn-secondary btn-sm w-full mt-sm" onClick={() => leaveChallenge(challenge.id)}>
                      Leave
                    </button>
                  ) : (
                    <button className="btn btn-ghost btn-sm w-full mt-sm" onClick={() => joinChallenge(challenge.id)}>
                      Join
                    </button>
                  )}
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Leaderboard Sidebar */}
        <div className="challenges-sidebar">
          <div className="card sticky-card">
            <div className="section-heading">
              <h2>Global Leaderboard</h2>
            </div>
            <Leaderboard users={mockLeaderboard} limit={8} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Challenges
