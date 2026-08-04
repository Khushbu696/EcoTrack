import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import ProgressBar from '../components/ProgressBar'
import './Dashboard.css'

function Dashboard() {
  const { state } = useApp()
  const { user, goals, activities } = state

  // Get active goals (not completed)
  const activeGoals = goals.filter(g => g.progress < g.target).slice(0, 3)
  const recentActivities = activities.slice(0, 4)

  return (
    <div className="page-content">
      <div className="page-header">
        <h1>Welcome back, {user?.name?.split(' ')[0]}! 🌱</h1>
        <p>Here's your eco-impact summary for today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid-4 mb-xl dashboard-stats">
        <div className="stat-card">
          <div className="stat-icon green">🌍</div>
          <div>
            <div className="stat-value">{user?.carbonSaved}</div>
            <div className="stat-label">kg CO₂ Saved</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon blue">⚡</div>
          <div>
            <div className="stat-value">{user?.points?.toLocaleString()}</div>
            <div className="stat-label">Total Points</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon orange">🔥</div>
          <div>
            <div className="stat-value">{user?.streak}</div>
            <div className="stat-label">Day Streak</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon purple">🏆</div>
          <div>
            <div className="stat-value">{user?.goalsCompleted}</div>
            <div className="stat-label">Goals Met</div>
          </div>
        </div>
      </div>

      <div className="dashboard-grid">
        {/* Main Column */}
        <div className="dashboard-main-col">
          {/* Active Goals */}
          <div className="card mb-lg">
            <div className="section-heading">
              <h2>Active Goals</h2>
              <Link to="/goals" className="btn btn-ghost btn-sm">View All</Link>
            </div>
            
            {activeGoals.length > 0 ? (
              <div className="dash-goals-list">
                {activeGoals.map(goal => (
                  <div key={goal.id} className="dash-goal-item">
                    <div className="dash-goal-header">
                      <span className="dash-goal-title">{goal.title}</span>
                      <span className="tag">{goal.category}</span>
                    </div>
                    <ProgressBar 
                      value={goal.progress} 
                      max={goal.target} 
                      label={`${goal.progress} / ${goal.target} ${goal.unit}`}
                      color={
                        goal.category === 'waste' ? 'green' :
                        goal.category === 'energy' ? 'blue' :
                        goal.category === 'water' ? 'blue' : 'orange'
                      }
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <div className="empty-state-icon">🎯</div>
                <h3>No active goals</h3>
                <p>Set a new goal to start earning points.</p>
                <Link to="/goals" className="btn btn-primary mt-md">Create Goal</Link>
              </div>
            )}
          </div>

          {/* Impact Visualization */}
          <div className="card">
            <h2 className="card-title">Your Impact Equivalent</h2>
            <div className="impact-visual">
              <div className="impact-item">
                <div className="impact-icon">🌳</div>
                <div className="impact-info">
                  <strong>{Math.max(1, Math.floor((user?.carbonSaved || 0) / 5)) || Math.max(1, Math.floor((user?.points || 0) / 150))} Trees</strong>
                  <span>Planted</span>
                </div>
              </div>
              <div className="impact-item">
                <div className="impact-icon">🚗</div>
                <div className="impact-info">
                  <strong>{Math.max(10, Math.round((user?.carbonSaved || 0) * 2.4)) || Math.max(10, Math.round((user?.points || 0) * 0.1))} Miles</strong>
                  <span>Not Driven</span>
                </div>
              </div>
              <div className="impact-item">
                <div className="impact-icon">📱</div>
                <div className="impact-info">
                  <strong>{(Math.max(100, Math.round((user?.carbonSaved || 0) * 100)) || Math.max(100, Math.round((user?.points || 0) * 4.2))).toLocaleString()} hrs</strong>
                  <span>Phone Charged</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Column */}
        <div className="dashboard-side-col">
          {/* Recent Activity */}
          <div className="card">
            <h2 className="card-title">Recent Activity</h2>
            <div className="activity-feed">
              {recentActivities.map(activity => (
                <div key={activity.id} className="activity-item">
                  <div className="activity-icon">{activity.icon}</div>
                  <div className="activity-content">
                    <div className="activity-title">{activity.title}</div>
                    <div className="activity-desc">{activity.description}</div>
                    <div className="activity-time">
                      {new Date(activity.timestamp).toLocaleDateString(undefined, { 
                        month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' 
                      })}
                    </div>
                  </div>
                  {activity.points > 0 && (
                    <div className="activity-points">+{activity.points}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
