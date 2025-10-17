import { motion } from 'framer-motion'
import { Plus, Zap, Target } from 'lucide-react'
import Card from '../ui/Card'
import Button from '../ui/Button'
import UserProfile from '../UserProfile'
import ImpactDashboard from '../ImpactDashboard'
import ChallengeCard from '../ChallengeCard'
import { useAppStore } from '../../stores/appStore'

const HomeScreen = () => {
  const { challenges, user, logEcoAction, setActiveTab } = useAppStore()
  
  const activeChallenges = challenges.filter(c => c.status === 'accepted').slice(0, 2)
  const suggestedChallenges = challenges.filter(c => c.status === 'suggested').slice(0, 1)
  
  const handleQuickAction = (actionType) => {
    const actions = {
      recycle: {
        type: 'Recycling',
        description: 'Recycled household items',
        ecoPointsEarned: 25,
        xpEarned: 15,
        estimatedImpact: { co2Saved: 0.5, wasteReduced: 0.2 }
      },
      walk: {
        type: 'Transport',
        description: 'Walked instead of driving',
        ecoPointsEarned: 30,
        xpEarned: 20,
        estimatedImpact: { co2Saved: 2.1, kmSaved: 5 }
      },
      energy: {
        type: 'Energy',
        description: 'Reduced energy consumption',
        ecoPointsEarned: 20,
        xpEarned: 12,
        estimatedImpact: { co2Saved: 1.8, energySaved: 2 }
      }
    }
    
    logEcoAction(actions[actionType])
  }
  
  return (
    <div className="space-y-6 pb-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="gradient-bg rounded-xl p-6 text-white"
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-bold">Welcome back, {user.username || 'Eco Warrior'}!</h2>
            <p className="text-white/80">Ready to make a positive impact today?</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold">{user.level}</p>
            <p className="text-white/80 text-sm">Level</p>
          </div>
        </div>
        
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <p className="text-lg font-semibold">{user.totalEcoPoints}</p>
            <p className="text-white/80 text-xs">Eco Points</p>
          </div>
          <div className="text-center">
            <p className="text-lg font-semibold">{user.experiencePoints}</p>
            <p className="text-white/80 text-xs">Experience</p>
          </div>
          <div className="text-center">
            <p className="text-lg font-semibold">
              {Math.floor((user.level - 1) * 100 + (user.experiencePoints % 100))}
            </p>
            <p className="text-white/80 text-xs">Progress</p>
          </div>
        </div>
      </motion.div>
      
      <UserProfile />
      
      <Card className="space-y-4">
        <h3 className="text-lg font-semibold text-textPrimary">Quick Actions</h3>
        <div className="grid grid-cols-3 gap-3">
          <Button
            variant="secondary"
            className="flex flex-col items-center space-y-2 h-auto py-3"
            onClick={() => handleQuickAction('recycle')}
          >
            <div className="w-8 h-8 bg-success/10 rounded-full flex items-center justify-center">
              <span className="text-success">♻️</span>
            </div>
            <span className="text-xs">Recycle</span>
          </Button>
          <Button
            variant="secondary"
            className="flex flex-col items-center space-y-2 h-auto py-3"
            onClick={() => handleQuickAction('walk')}
          >
            <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
              <span className="text-primary">🚶</span>
            </div>
            <span className="text-xs">Walk</span>
          </Button>
          <Button
            variant="secondary"
            className="flex flex-col items-center space-y-2 h-auto py-3"
            onClick={() => handleQuickAction('energy')}
          >
            <div className="w-8 h-8 bg-warning/10 rounded-full flex items-center justify-center">
              <Zap className="w-4 h-4 text-warning" />
            </div>
            <span className="text-xs">Save Energy</span>
          </Button>
        </div>
      </Card>
      
      {activeChallenges.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-textPrimary">Active Challenges</h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setActiveTab('challenges')}
            >
              View All
            </Button>
          </div>
          {activeChallenges.map(challenge => (
            <ChallengeCard key={challenge.id} challenge={challenge} />
          ))}
        </div>
      )}
      
      {suggestedChallenges.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-textPrimary">Suggested for You</h3>
          {suggestedChallenges.map(challenge => (
            <ChallengeCard key={challenge.id} challenge={challenge} />
          ))}
        </div>
      )}
      
      <ImpactDashboard variant="personal" />
    </div>
  )
}

export default HomeScreen