import { motion } from 'framer-motion'

const ProgressBar = ({ progress, className = '', showPercentage = true }) => {
  const percentage = Math.min(Math.max(progress, 0), 100)
  
  return (
    <div className={`w-full ${className}`}>
      <div className="flex justify-between items-center mb-1">
        {showPercentage && (
          <span className="text-sm text-textSecondary">{percentage.toFixed(0)}%</span>
        )}
      </div>
      <div className="w-full bg-surface rounded-full h-2">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="h-2 bg-gradient-to-r from-primary to-accent rounded-full"
        />
      </div>
    </div>
  )
}

export default ProgressBar