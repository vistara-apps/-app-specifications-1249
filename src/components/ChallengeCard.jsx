import { motion } from 'framer-motion'
import { Calendar, Award, Zap, Leaf } from 'lucide-react'
import Card from './ui/Card'
import Button from './ui/Button'
import { useAppStore } from '../stores/appStore'

const ChallengeCard = ({ challenge }) => {
  const { acceptChallenge, completeChallenge } = useAppStore()
  
  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Easy': return 'text-success'
      case 'Medium': return 'text-warning'
      case 'Hard': return 'text-danger'
      default: return 'text-textSecondary'
    }
  }
  
  const getCategoryIcon = (category) => {
    switch (category) {
      case 'Energy': return <Zap className="w-4 h-4" />
      case 'Waste': return <Leaf className="w-4 h-4" />
      case 'Transport': return <Award className="w-4 h-4" />
      default: return <Leaf className="w-4 h-4" />
    }
  }
  
  const handleAction = () => {
    if (challenge.status === 'suggested') {
      acceptChallenge(challenge.id)
    } else if (challenge.status === 'accepted') {
      completeChallenge(challenge.id)
    }
  }
  
  const getButtonText = () => {
    switch (challenge.status) {
      case 'suggested': return 'Accept Challenge'
      case 'accepted': return 'Mark Complete'
      case 'completed': return 'Completed'
      default: return 'View'
    }
  }
  
  const getButtonVariant = () => {
    switch (challenge.status) {
      case 'suggested': return 'primary'
      case 'accepted': return 'success'
      case 'completed': return 'secondary'
      default: return 'ghost'
    }
  }
  
  return (
    <Card hover className="space-y-4">
      <div className="flex items-start justify-between">
        <div className="flex items-center space-x-2">
          <div className="p-2 bg-primary/10 rounded-md text-primary">
            {getCategoryIcon(challenge.category)}
          </div>
          <div>
            <h3 className="font-semibold text-textPrimary">{challenge.name}</h3>
            <div className="flex items-center space-x-2 text-sm text-textSecondary">
              <span className={getDifficultyColor(challenge.difficulty)}>
                {challenge.difficulty}
              </span>
              <span>•</span>
              <span>{challenge.category}</span>
            </div>
          </div>
        </div>
      </div>
      
      <p className="text-textSecondary text-sm leading-relaxed">
        {challenge.description}
      </p>
      
      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-1">
            <Award className="w-4 h-4 text-warning" />
            <span className="text-textSecondary">{challenge.rewardPoints} pts</span>
          </div>
          <div className="flex items-center space-x-1">
            <Zap className="w-4 h-4 text-accent" />
            <span className="text-textSecondary">{challenge.rewardXP} XP</span>
          </div>
          <div className="flex items-center space-x-1">
            <Calendar className="w-4 h-4 text-primary" />
            <span className="text-textSecondary">{challenge.duration} days</span>
          </div>
        </div>
      </div>
      
      {challenge.impactEstimation && (
        <div className="bg-surface/50 rounded-md p-3">
          <h4 className="text-xs font-medium text-textSecondary mb-2">Estimated Impact</h4>
          <div className="grid grid-cols-2 gap-2 text-xs">
            {challenge.impactEstimation.co2Saved && (
              <div>
                <span className="text-success">CO₂ Saved:</span>
                <span className="ml-1 text-textPrimary">{challenge.impactEstimation.co2Saved}kg</span>
              </div>
            )}
            {challenge.impactEstimation.energySaved && (
              <div>
                <span className="text-warning">Energy:</span>
                <span className="ml-1 text-textPrimary">{challenge.impactEstimation.energySaved}kWh</span>
              </div>
            )}
            {challenge.impactEstimation.wasteReduced && (
              <div>
                <span className="text-accent">Waste:</span>
                <span className="ml-1 text-textPrimary">{challenge.impactEstimation.wasteReduced}kg</span>
              </div>
            )}
            {challenge.impactEstimation.kmSaved && (
              <div>
                <span className="text-primary">Distance:</span>
                <span className="ml-1 text-textPrimary">{challenge.impactEstimation.kmSaved}km</span>
              </div>
            )}
          </div>
        </div>
      )}
      
      <Button
        variant={getButtonVariant()}
        className="w-full"
        disabled={challenge.status === 'completed'}
        onClick={handleAction}
      >
        {getButtonText()}
      </Button>
    </Card>
  )
}

export default ChallengeCard