import { motion } from 'framer-motion'
import { User, Zap, Award, Target } from 'lucide-react'
import Card from './ui/Card'
import ProgressBar from './ui/ProgressBar'
import { useAppStore } from '../stores/appStore'

const UserProfile = () => {
  const { user, userBadges, badges, userChallenges } = useAppStore()
  
  const currentLevelXP = (user.level - 1) * 100
  const nextLevelXP = user.level * 100
  const progressToNextLevel = ((user.experiencePoints - currentLevelXP) / (nextLevelXP - currentLevelXP)) * 100
  
  const activeChallenges = userChallenges.filter(uc => uc.status === 'accepted').length
  const completedChallenges = userChallenges.filter(uc => uc.status === 'completed').length
  
  const unlockedBadges = userBadges.map(ub => badges.find(b => b.id === ub.badgeId)).filter(Boolean)
  
  return (
    <Card className="space-y-6">
      <div className="flex items-center space-x-4">
        <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
          <User className="w-8 h-8 text-white" />
        </div>
        <div className="flex-1">
          <h2 className="text-xl font-semibold text-textPrimary">
            {user.username || 'Eco Warrior'}
          </h2>
          <p className="text-textSecondary">Level {user.level} • {user.totalEcoPoints} Eco Points</p>
        </div>
      </div>
      
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-textSecondary">Progress to Level {user.level + 1}</span>
          <span className="text-textPrimary font-medium">
            {user.experiencePoints - currentLevelXP}/{nextLevelXP - currentLevelXP} XP
          </span>
        </div>
        <ProgressBar progress={progressToNextLevel} showPercentage={false} />
      </div>
      
      <div className="grid grid-cols-3 gap-4">
        <div className="text-center">
          <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-lg mx-auto mb-2">
            <Zap className="w-5 h-5 text-primary" />
          </div>
          <p className="text-lg font-semibold text-textPrimary">{user.experiencePoints}</p>
          <p className="text-xs text-textSecondary">Total XP</p>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center w-10 h-10 bg-success/10 rounded-lg mx-auto mb-2">
            <Target className="w-5 h-5 text-success" />
          </div>
          <p className="text-lg font-semibold text-textPrimary">{completedChallenges}</p>
          <p className="text-xs text-textSecondary">Completed</p>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center w-10 h-10 bg-warning/10 rounded-lg mx-auto mb-2">
            <Award className="w-5 h-5 text-warning" />
          </div>
          <p className="text-lg font-semibold text-textPrimary">{unlockedBadges.length}</p>
          <p className="text-xs text-textSecondary">Badges</p>
        </div>
      </div>
      
      {unlockedBadges.length > 0 && (
        <div className="space-y-3">
          <h4 className="font-medium text-textPrimary">Recent Badges</h4>
          <div className="flex space-x-2">
            {unlockedBadges.slice(0, 3).map((badge) => (
              <motion.div
                key={badge.id}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="flex items-center space-x-2 bg-surface/50 rounded-lg p-2"
              >
                <span className="text-lg">{badge.imageUrl}</span>
                <div>
                  <p className="text-sm font-medium text-textPrimary">{badge.name}</p>
                  <p className="text-xs text-textSecondary">{badge.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </Card>
  )
}

export default UserProfile