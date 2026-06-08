import { useNavigate } from 'react-router-dom'
import './Home.css'

function Home() {
  const navigate = useNavigate()

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-badge">Join 50,000+ Eco Warriors 🌱</div>
          <h1 className="hero-title">
            Make Every Action <span>Count</span> for the Planet
          </h1>
          <p className="hero-subtitle">
            EcoTrack turns sustainable living into a rewarding challenge. Track your carbon footprint, crush eco goals, and compete with friends to build a greener future.
          </p>
          <div className="hero-actions">
            <button className="btn btn-primary btn-lg" onClick={() => navigate('/register')}>
              Start Your Journey
            </button>
            <button className="btn btn-secondary btn-lg" onClick={() => navigate('/login')}>
              Welcome Back
            </button>
          </div>
        </div>
        
        {/* Animated Hero Visuals */}
        <div className="hero-visual">
          <div className="planet-container">
            <div className="planet">🌍</div>
            <div className="orbit orbit-1">
              <span className="orbit-item" style={{ animationDelay: '0s' }}>♻️</span>
            </div>
            <div className="orbit orbit-2">
              <span className="orbit-item" style={{ animationDelay: '-2s' }}>⚡</span>
            </div>
            <div className="orbit orbit-3">
              <span className="orbit-item" style={{ animationDelay: '-4s' }}>💧</span>
            </div>
            <div className="orbit orbit-4">
              <span className="orbit-item" style={{ animationDelay: '-6s' }}>🚴</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features-section">
        <div className="section-header text-center">
          <h2>Why Choose EcoTrack?</h2>
          <p className="text-muted">Simple habits, massive impact.</p>
        </div>
        
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon green">📊</div>
            <h3>Track Your Impact</h3>
            <p>Log your daily activities and see your carbon footprint shrink in real-time with beautiful charts.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon blue">🎯</div>
            <h3>Set Meaningful Goals</h3>
            <p>Create personalized challenges across waste, energy, water, and transport categories.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon orange">🏆</div>
            <h3>Compete & Win</h3>
            <p>Climb the leaderboard by earning points for every sustainable action. Unlock exclusive eco badges.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon purple">🤝</div>
            <h3>Join the Community</h3>
            <p>Share tips, join group challenges, and get inspired by a global network of earth defenders.</p>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="cta-section">
        <div className="cta-content text-center">
          <h2>Ready to become an Eco Warrior?</h2>
          <p>It takes 30 seconds to sign up. The Earth will thank you forever.</p>
          <button className="btn btn-primary btn-lg mt-md" onClick={() => navigate('/register')}>
            Create Free Account
          </button>
        </div>
      </section>

      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} EcoTrack. Built for the planet. 🌍</p>
      </footer>
    </div>
  )
}

export default Home
