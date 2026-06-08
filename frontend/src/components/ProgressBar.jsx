import { useEffect, useRef } from 'react'
import './ProgressBar.css'

/**
 * Animated ProgressBar component
 * @param {number} value - Current value
 * @param {number} max - Maximum value (default 100)
 * @param {string} label - Optional label (left side)
 * @param {string} color - 'green' | 'blue' | 'orange' | 'purple'
 * @param {boolean} showPercent - Show percentage on right
 * @param {string} size - 'sm' | 'md' | 'lg'
 */
function ProgressBar({
  value = 0,
  max = 100,
  label = '',
  color = 'green',
  showPercent = true,
  size = 'md',
}) {
  const fillRef = useRef(null)
  const percentage = Math.min(Math.round((value / max) * 100), 100)

  useEffect(() => {
    // Animate on mount using requestAnimationFrame
    const fill = fillRef.current
    if (fill) {
      fill.style.width = '0%'
      requestAnimationFrame(() => {
        setTimeout(() => {
          fill.style.width = `${percentage}%`
        }, 100)
      })
    }
  }, [percentage])

  return (
    <div className="progress-container">
      {/* Label row */}
      {(label || showPercent) && (
        <div className="progress-label">
          {label && <span>{label}</span>}
          {showPercent && (
            <span className={`progress-percent ${percentage >= 100 ? 'complete' : ''}`}>
              {percentage >= 100 ? '✅ Complete' : `${percentage}%`}
            </span>
          )}
        </div>
      )}

      {/* Track */}
      <div className={`progress-track progress-track-${size}`}>
        <div
          ref={fillRef}
          className={`progress-fill progress-fill-${color}`}
          role="progressbar"
          aria-valuenow={value}
          aria-valuemin={0}
          aria-valuemax={max}
          aria-label={label || 'Progress'}
        />
      </div>
    </div>
  )
}

export default ProgressBar
