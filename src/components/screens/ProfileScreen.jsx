import { motion } from 'framer-motion'
import { Settings, Award, Target, Zap, LogOut } from 'lucide-react'
import Card from '../ui/Card'
import Button from '../ui/Button'
import UserProfile from '../UserProfile'
import { useAppStore } from '../../stores/appStore'
import { useAbstractWallet } from '../../hooks/useAbstractWallet'

const ProfileScreen = () => {
  const { user, userBadges, badges, userChallenges, ecoActions } = useAppStore()
  const { logout } = useAbstractWallet()
  
  const completedChallenges = userChallenges.filter(uc => uc.status === 'completed').length
  const totalActions = ecoActions.length
  const unlockedBadges = userBadges.map(ub => badges.find(b => b.id === ub.badgeId)).filter(Boolean)
  
  const stats = [
    { icon: Target, label: 'Challenges Completed', value: completedChallenges, color: 'text-success' },
    { icon: Zap, label: 'Actions Logged', value: totalActions, color: 'text-primary' },
    { icon: Award, label: 'Badges Earned', value: unlockedBadges.length, color: 'text-warning' }
  ]
  
  return (
    <div className="space-y-6 pb-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-2"
      >
        <h2 className="text-2xl font-bold text-textPrimary">Profile</h2>
        <p className="text-textSecondary">Track your eco-journey progress</p>
      </motion.div>
      
      <UserProfile />
      
      <Card className="space-y-4">
        <h3 className="font-semibold text-textPrimary">Statistics</h3>
        <div className="grid grid-cols-1 gap-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center justify-between p-3 bg-surface/50 rounded-lg"
              >
                <div className="flex items-center space-x-3">
                  <div className={`p-2 bg-surface rounded-lg ${stat.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-textPrimary">{stat.label}</span>
                </div>
                <span className={`text-lg font-semibold ${stat.color}`}>
                  {stat.value}
                </span>
              </motion.div>
            )
          })}
        </div>
      </Card>
      
      {unlockedBadges.length > 0 && (
        <Card className="space-y-4">
          <h3 className="font-semibold text-textPrimary">Badges Collection</h3>
          <div className="grid grid-cols-2 gap-3">
            {unlockedBadges.map(badge => (
              <motion.div
                key={badge.id}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="bg-surface/50 rounded-lg p-4 text-center"
              >
                <div className="text-3xl mb-2">{badge.imageUrl}</div>
                <h4 className="font-medium text-textPrimary text-sm">{badge.name}</h4>
                <p className="text-xs text-textSecondary">{badge.description}</p>
              </motion.div>
            ))}
          </div>
        </Card>
      )}
      
      <Card className="space-y-4">
        <h3 className="font-semibold text-textPrimary">Settings</h3>
        <div className="space-y-2">
          <Button
            variant="secondary"
            className="w-full justify-start"
            onClick={() => {}}
          >
            <Settings className="w-4 h-4 mr-2" />
            Preferences
          </Button>
          <Button
            variant="secondary"
            className="w-full justify-start"
            onClick={() => {}}
          >
            <Award className="w-4 h-4 mr-2" />
            Achievements
          </Button>
          <Button
            variant="danger"
            className="w-full justify-start"
            onClick={logout}
          >
            <LogOut className="w-4 h-4 mr-2" />
            Disconnect Wallet
          </Button>
        </div>
      </Card>
    </div>
  )
}

export default ProfileScreen