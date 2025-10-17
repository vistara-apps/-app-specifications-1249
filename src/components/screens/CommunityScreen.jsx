import { motion } from 'framer-motion'
import { Users, Trophy, Globe } from 'lucide-react'
import Card from '../ui/Card'
import Leaderboard from '../Leaderboard'
import ImpactDashboard from '../ImpactDashboard'
import { useAppStore } from '../../stores/appStore'

const CommunityScreen = () => {
  const { globalImpact } = useAppStore()
  
  return (
    <div className="space-y-6 pb-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-2"
      >
        <h2 className="text-2xl font-bold text-textPrimary">Community</h2>
        <p className="text-textSecondary">Together we're making a difference</p>
      </motion.div>
      
      <Card className="space-y-4">
        <div className="flex items-center space-x-2">
          <Globe className="w-5 h-5 text-primary" />
          <h3 className="font-semibold text-textPrimary">Global Community</h3>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-primary">
              {globalImpact.totalUsers?.toLocaleString()}
            </p>
            <p className="text-textSecondary text-sm">Eco Warriors</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-success">
              {globalImpact.co2Saved?.toLocaleString()}kg
            </p>
            <p className="text-textSecondary text-sm">CO₂ Saved</p>
          </div>
        </div>
        <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg p-4 border border-primary/20">
          <p className="text-center text-textPrimary">
            🌍 Our community impact equals planting{' '}
            <span className="font-bold text-primary">
              {Math.floor(globalImpact.co2Saved / 22).toLocaleString()} trees
            </span>
          </p>
        </div>
      </Card>
      
      <Leaderboard />
      
      <ImpactDashboard variant="community" />
      
      <Card className="space-y-4">
        <div className="flex items-center space-x-2">
          <Trophy className="w-5 h-5 text-warning" />
          <h3 className="font-semibold text-textPrimary">Weekly Challenges</h3>
        </div>
        <div className="bg-gradient-to-r from-warning/10 to-danger/10 rounded-lg p-4 border border-warning/20">
          <div className="text-center">
            <p className="font-semibold text-textPrimary mb-2">Community Challenge</p>
            <p className="text-textSecondary text-sm mb-3">
              Collectively save 1,000kg of CO₂ this week
            </p>
            <div className="w-full bg-surface rounded-full h-3 mb-2">
              <div 
                className="h-3 bg-gradient-to-r from-warning to-danger rounded-full transition-all duration-500"
                style={{ width: `${Math.min((globalImpact.co2Saved % 1000) / 10, 100)}%` }}
              />
            </div>
            <p className="text-xs text-textSecondary">
              {(globalImpact.co2Saved % 1000).toFixed(0)}kg / 1,000kg
            </p>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default CommunityScreen