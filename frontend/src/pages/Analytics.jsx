import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar, Cell } from 'recharts'
import { useApp } from '../context/AppContext'
import './Analytics.css'

function Analytics() {
  const { state } = useApp()
  const analytics = state.analytics

  if (!analytics) {
    return (
      <div className="page-content" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
        <h3>Loading dynamic analytics...</h3>
      </div>
    )
  }

  const { monthlyProgress, categoryBreakdown, impactStats } = analytics

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="custom-tooltip">
          <p className="tooltip-label">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} className="tooltip-item" style={{ color: entry.color }}>
              {entry.name}: {entry.value} {entry.name === 'Carbon Saved' ? 'kg' : ''}
            </p>
          ))}
        </div>
      )
    }
    return null
  }

  return (
    <div className="page-content">
      <div className="page-header">
        <h1>Your Impact Analytics 📊</h1>
        <p>Visualize your contribution to a greener planet.</p>
      </div>

      {/* Impact Summary */}
      <div className="grid-4 mb-lg">
        <div className="stat-card">
          <div className="stat-icon green">🌳</div>
          <div>
            <div className="stat-value">{impactStats.treesEquivalent}</div>
            <div className="stat-label">Trees Equivalent</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon blue">💧</div>
          <div>
            <div className="stat-value">{impactStats.waterSavedLiters}</div>
            <div className="stat-label">Liters Water Saved</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon orange">♻️</div>
          <div>
            <div className="stat-value">{impactStats.plasticAvoided}</div>
            <div className="stat-label">kg Plastic Avoided</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon purple">🥗</div>
          <div>
            <div className="stat-value">{impactStats.mealsPlantBased}</div>
            <div className="stat-label">Plant-Based Meals</div>
          </div>
        </div>
      </div>

      <div className="analytics-grid">
        {/* Progress Chart */}
        <div className="card chart-card">
          <h2 className="card-title mb-md">Carbon Saved vs Points Earned</h2>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyProgress} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorPoints" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4FC3F7" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#4FC3F7" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorCarbon" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2E7D32" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#2E7D32" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" stroke="#90A4AE" tick={{ fill: '#607D8B' }} />
                <YAxis yAxisId="left" stroke="#90A4AE" tick={{ fill: '#607D8B' }} />
                <YAxis yAxisId="right" orientation="right" stroke="#90A4AE" tick={{ fill: '#607D8B' }} />
                <CartesianGrid strokeDasharray="3 3" stroke="#C8E6C9" vertical={false} />
                <Tooltip content={<CustomTooltip />} />
                <Area yAxisId="left" type="monotone" dataKey="points" name="Points" stroke="#4FC3F7" strokeWidth={3} fill="url(#colorPoints)" />
                <Area yAxisId="right" type="monotone" dataKey="carbon" name="Carbon Saved" stroke="#2E7D32" strokeWidth={3} fill="url(#colorCarbon)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Breakdown Chart */}
        <div className="card chart-card">
          <h2 className="card-title mb-md">Impact by Category</h2>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryBreakdown} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#C8E6C9" horizontal={false} />
                <XAxis type="number" stroke="#90A4AE" tick={{ fill: '#607D8B' }} />
                <YAxis dataKey="name" type="category" stroke="#90A4AE" tick={{ fill: '#607D8B' }} />
                <Tooltip cursor={{ fill: 'rgba(46, 125, 50, 0.05)' }} content={<CustomTooltip />} />
                <Bar dataKey="value" name="Impact %" radius={[0, 4, 4, 0]} barSize={24}>
                  {categoryBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Analytics
