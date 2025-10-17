import { motion } from 'framer-motion'
import { TrendingUp, Calendar } from 'lucide-react'
import { useState } from 'react'
import Card from '../ui/Card'
import Button from '../ui/Button'
import ImpactDashboard from '../ImpactDashboard'
import { useAppStore } from '../../stores/appStore'

const ImpactScreen = () => {
  const { ecoActions, totalImpact } = useAppStore()
  const [timeFrame, setTimeFrame] = useState('week')
  
  const timeFrames = [
    { id: 'week', label: 'This Week' },
    { id: 'month', label: 'This Month' },
    { id: 'year', label: 'This Year' }
  ]
  
  const recentActions = ecoActions.slice(-5).reverse()
  
  return (
    <div className="space-y-6 pb-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-2"
      >
        <h2 className="text-2xl font-bold text-textPrimary">Your Impact</h2>
        <p className="text-textSecondary">Track your environmental contributions</p>
      </motion.div>
      
      <Card className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-textPrimary">Time Frame</h3>
          <Calendar className="w-4 h-4 text-textSecondary" />
        </div>
        <div className="flex space-x-2">
          {timeFrames.map(frame => (
            <Button
              key={frame.id}
              variant={timeFrame === frame.id ? 'primary' : 'secondary'}
              size="sm"
              onClick={() => setTimeFrame(frame.id)}
              className="flex-1"
            >
              {frame.label}
            </Button>
          ))}
        </div>
      </Card>
      
      <ImpactDashboard variant="personal" />
      
      <Card className="space-y-4">
        <div className="flex items-center space-x-2">
          <TrendingUp className="w-5 h-5 text-success" />
          <h3 className="font-semibold text-textPrimary">Impact Trend</h3>
        </div>
        <div className="bg-gradient-to-r from-success/10 to-primary/10 rounded-lg p-4 border border-success/20">
          <div className="text-center">
            <p className="text-2xl font-bold text-success">+{totalImpact.co2Saved?.toFixed(1) || 0}kg</p>
            <p className="text-textSecondary">CO₂ saved this {timeFrame}</p>
            <p className="text-xs text-textSecondary mt-2">
              📈 {totalImpact.co2Saved > 10 ? 'Great progress!' : 'Keep going!'}
            </p>
          </div>
        </div>
      </Card>
      
      {recentActions.length > 0 && (
        <Card className="space-y-4">
          <h3 className="font-semibold text-textPrimary">Recent Actions</h3>
          <div className="space-y-3">
            {recentActions.map(action => (
              <motion.div
                key={action.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center justify-between p-3 bg-surface/50 rounded-lg"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-primary text-sm">
                      {action.type === 'Energy' ? '⚡' : 
                       action.type === 'Transport' ? '🚶' : '♻️'}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-textPrimary">{action.description}</p>
                    <p className="text-xs text-textSecondary">
                      {new Date(action.timestamp).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-success">
                    +{action.ecoPointsEarned} pts
                  </p>
                  <p className="text-xs text-textSecondary">
                    {action.estimatedImpact?.co2Saved?.toFixed(1) || 0}kg CO₂
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </Card>
      )}
    </div>
  )
}

export default ImpactScreen