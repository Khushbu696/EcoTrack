import { useState } from 'react'
import { useApp } from '../context/AppContext'
import ProgressBar from '../components/ProgressBar'
import Modal from '../components/Modal'
import './Goals.css'

function Goals() {
  const { state, addGoal, updateGoal, deleteGoal } = useApp()
  const { goals } = state

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [formData, setFormData] = useState({
    title: '', category: 'waste', description: '', target: '', unit: ''
  })

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
  const [goalToDelete, setGoalToDelete] = useState(null)

  const handleAddGoal = (e) => {
    e.preventDefault()
    addGoal({
      title: formData.title,
      category: formData.category,
      description: formData.description,
      target: Number(formData.target),
      unit: formData.unit,
      points: Number(formData.target) * 10
    })
    setIsModalOpen(false)
    setFormData({ title: '', category: 'waste', description: '', target: '', unit: '' })
  }

  const handleUpdateProgress = (goal, increment) => {
    const newProgress = Math.min(goal.progress + increment, goal.target)
    updateGoal({ ...goal, progress: newProgress })
  }

  const initiateDeleteGoal = (goal) => {
    setGoalToDelete(goal)
    setIsDeleteModalOpen(true)
  }

  const cancelDeleteGoal = () => {
    setIsDeleteModalOpen(false)
    setGoalToDelete(null)
  }

  const handleConfirmDeleteGoal = () => {
    if (goalToDelete) {
      deleteGoal(goalToDelete._id || goalToDelete.id)
      cancelDeleteGoal()
    }
  }

  return (
    <div className="page-content">
      <div className="page-header section-heading">
        <div>
          <h1>My Goals 🎯</h1>
          <p>Track your personal environmental targets.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
          + New Goal
        </button>
      </div>

      <div className="goals-grid">
        {goals.map(goal => (
          <div key={goal._id || goal.id} className="card goal-card">
            <div className="goal-card-header">
              <span className={`goal-icon ${goal.category}`}>
                {goal.category === 'waste' ? '♻️' : 
                 goal.category === 'water' ? '💧' : 
                 goal.category === 'energy' ? '⚡' : 
                 goal.category === 'transport' ? '🚌' : '🥗'}
              </span>
              <div className="goal-actions">
                <button className="btn btn-ghost btn-sm" onClick={() => initiateDeleteGoal(goal)} title="Delete">Delete</button>
              </div>
            </div>
            
            <h3 className="goal-title">{goal.title}</h3>
            <p className="goal-desc">{goal.description}</p>
            
            <div className="goal-progress-section">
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

            <div className="goal-footer">
              <span className="goal-points">🏅 {goal.points} pts</span>
              {goal.progress < goal.target ? (
                <button 
                  className="btn btn-secondary btn-sm" 
                  onClick={() => handleUpdateProgress(goal, 1)}
                >
                  + Add Progress
                </button>
              ) : (
                <span className="text-success fw-bold">Completed!</span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Add Goal Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create New Goal">
        <form onSubmit={handleAddGoal}>
          <div className="form-group">
            <label className="form-label">Title</label>
            <input 
              type="text" 
              className="form-input" 
              required 
              value={formData.title}
              onChange={e => setFormData({...formData, title: e.target.value})}
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">Category</label>
            <select 
              className="form-select" 
              value={formData.category}
              onChange={e => setFormData({...formData, category: e.target.value})}
            >
              <option value="waste">Waste Reduction</option>
              <option value="energy">Energy Saving</option>
              <option value="water">Water Conservation</option>
              <option value="transport">Sustainable Transport</option>
              <option value="food">Eco-friendly Food</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea 
              className="form-textarea" 
              rows="2"
              value={formData.description}
              onChange={e => setFormData({...formData, description: e.target.value})}
            ></textarea>
          </div>

          <div className="grid-2">
            <div className="form-group">
              <label className="form-label">Target Number</label>
              <input 
                type="number" 
                className="form-input" 
                required 
                min="1"
                value={formData.target}
                onChange={e => setFormData({...formData, target: e.target.value})}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Unit (e.g., days, kg)</label>
              <input 
                type="text" 
                className="form-input" 
                required 
                value={formData.unit}
                onChange={e => setFormData({...formData, unit: e.target.value})}
              />
            </div>
          </div>

          <div className="mt-md flex justify-between">
            <button type="button" className="btn btn-ghost" onClick={() => setIsModalOpen(false)}>Cancel</button>
            <button type="submit" className="btn btn-primary">Save Goal</button>
          </div>
        </form>
      </Modal>

      {/* Delete Goal Confirmation Modal */}
      <Modal isOpen={isDeleteModalOpen} onClose={cancelDeleteGoal} title="Confirm Delete" size="sm">
        <div>
          <p className="mb-md">Are you sure you want to delete the goal "<strong>{goalToDelete?.title}</strong>"? This action cannot be undone.</p>
          <div className="flex justify-between mt-md">
            <button className="btn btn-ghost" onClick={cancelDeleteGoal}>Cancel</button>
            <button className="btn btn-danger" onClick={handleConfirmDeleteGoal}>Delete</button>
          </div>
        </div>
      </Modal>
    </div>
  )
}

export default Goals
