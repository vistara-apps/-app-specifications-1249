import { motion } from 'framer-motion'
import { Trophy, Medal, Award } from 'lucide-react'
import Card from './ui/Card'
import { useAppStore } from '../stores/appStore'
import { useEffect } from 'react'

const Leaderboard = () => {
  const { leaderboard, generateLeaderboard, user } = useAppStore()
  
  useEffect(() => {
    generateLeaderboard()
  }, [generateLeaderboard])
  
  const getRankIcon = (rank) => {
    switch (rank) {
      case 1: return <Trophy className="w-5 h-5 text-warning" />
      case 2: return <Medal className="w-5 h-5 text-textSecondary" />
      case 3: return <Award className="w-5 h-5 text-warning/70" />
      default: return <span className="w-5 h-5 flex items-center justify-center text-textSecondary font-bold">{rank}</span>
    }
  }
  
  const getRankBg = (rank) => {
    switch (rank) {
      case 1: return 'bg-gradient-to-r from-warning/20 to-warning/10 border-warning/30'
      case 2: return 'bg-gradient-to-r from-textSecondary/20 to-textSecondary/10 border-textSecondary/30'
      case 3: return 'bg-gradient-to-r from-warning/15 to-warning/5 border-warning/20'
      default: return 'bg-surface/50 border-primary/10'
    }
  }
  
  return (
    <Card className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold text-textPrimary">Global Leaderboard</h3>
        <div className="text-sm text-textSecondary">This Week</div>
      </div>
      
      <div className="space-y-3">
        {leaderboard.map((player, index) => {
          const rank = index + 1
          const isCurrentUser = player.username === user.username
          
          return (
            <motion.div
              key={player.username}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`p-3 rounded-lg border transition-all ${getRankBg(rank)} ${
                isCurrentUser ? 'ring-2 ring-primary/50' : ''
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  {getRankIcon(rank)}
                  <div>
                    <p className={`font-medium ${isCurrentUser ? 'text-primary' : 'text-textPrimary'}`}>
                      {player.username}
                      {isCurrentUser && <span className="ml-2 text-xs text-primary">(You)</span>}
                    </p>
                    <p className="text-sm text-textSecondary">Level {player.level}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-textPrimary">
                    {player.totalEcoPoints.toLocaleString()}
                  </p>
                  <p className="text-xs text-textSecondary">eco points</p>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>
    </Card>
  )
}

export default Leaderboard