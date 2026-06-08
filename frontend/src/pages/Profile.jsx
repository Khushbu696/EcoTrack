import { useState } from 'react'
import { useApp } from '../context/AppContext'
import Badge from '../components/Badge'
import Modal from '../components/Modal'
import './Profile.css'

function Profile() {
  const { state, updateUser } = useApp()
  const { user } = state

  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: user?.name || '',
    bio: user?.bio || '',
    location: user?.location || ''
  })

  const handleSaveProfile = (e) => {
    e.preventDefault()
    updateUser(formData)
    setIsEditModalOpen(false)
  }

  if (!user) return null

  // Split badges into earned and locked
  const earnedBadges = user.badges?.filter(b => b.earned) || []
  const lockedBadges = user.badges?.filter(b => !b.earned) || []

  return (
    <div className="page-content">
      <div className="profile-header-card card mb-xl">
        <div className="profile-hero">
          <div className="profile-avatar-large">{user.avatar}</div>
          <div className="profile-info">
            <div className="profile-title-row">
              <h1>{user.name}</h1>
              <button className="btn btn-ghost btn-sm" onClick={() => setIsEditModalOpen(true)}>
                Edit Profile
              </button>
            </div>
            <div className="profile-meta">
              <span className="badge badge-green">{user.level} (Lvl {user.levelNum})</span>
              <span>📍 {user.location}</span>
              <span>📅 Joined {new Date(user.joinedDate).toLocaleDateString(undefined, { month: 'long', year: 'numeric' })}</span>
            </div>
            <p className="profile-bio">{user.bio}</p>
          </div>
        </div>

        <div className="profile-stats-row">
          <div className="profile-stat">
            <span className="ps-val">{user.points?.toLocaleString()}</span>
            <span className="ps-label">Total Points</span>
          </div>
          <div className="profile-stat">
            <span className="ps-val">{user.carbonSaved} kg</span>
            <span className="ps-label">CO₂ Saved</span>
          </div>
          <div className="profile-stat">
            <span className="ps-val">{user.streak}</span>
            <span className="ps-label">Day Streak</span>
          </div>
          <div className="profile-stat">
            <span className="ps-val">{earnedBadges.length}</span>
            <span className="ps-label">Badges Earned</span>
          </div>
        </div>
      </div>

      {/* Badges Section */}
      <section className="profile-badges-section">
        <div className="section-heading">
          <h2>My Eco Badges 🏅</h2>
        </div>

        <div className="badges-container mb-xl">
          <h3 className="badges-subtitle">Earned ({earnedBadges.length})</h3>
          <div className="badges-grid">
            {earnedBadges.map(badge => (
              <Badge key={badge.id} badge={badge} />
            ))}
          </div>
        </div>

        <div className="badges-container">
          <h3 className="badges-subtitle text-muted">Locked ({lockedBadges.length})</h3>
          <div className="badges-grid">
            {lockedBadges.map(badge => (
              <Badge key={badge.id} badge={badge} />
            ))}
          </div>
        </div>
      </section>

      {/* Edit Profile Modal */}
      <Modal isOpen={isEditModalOpen} onClose={() => setIsEditModalOpen(false)} title="Edit Profile">
        <form onSubmit={handleSaveProfile}>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input 
              type="text" 
              className="form-input" 
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Location</label>
            <input 
              type="text" 
              className="form-input" 
              value={formData.location}
              onChange={e => setFormData({...formData, location: e.target.value})}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Bio</label>
            <textarea 
              className="form-textarea" 
              rows="3"
              value={formData.bio}
              onChange={e => setFormData({...formData, bio: e.target.value})}
            ></textarea>
          </div>
          <div className="mt-md flex justify-between">
            <button type="button" className="btn btn-ghost" onClick={() => setIsEditModalOpen(false)}>Cancel</button>
            <button type="submit" className="btn btn-primary">Save Changes</button>
          </div>
        </form>
      </Modal>
    </div>
  )
}

export default Profile
