import { motion } from 'framer-motion'
import { Zap, Droplets, Trash2, Leaf } from 'lucide-react'
import Card from './ui/Card'
import { useAppStore } from '../stores/appStore'

const ImpactDashboard = ({ variant = 'personal' }) => {
  const { totalImpact, globalImpact } = useAppStore()
  
  const impact = variant === 'personal' ? totalImpact : globalImpact
  const isGlobal = variant === 'community'
  
  const impactItems = [
    {
      icon: <Leaf className="w-5 h-5" />,
      label: 'CO₂ Saved',
      value: impact.co2Saved || 0,
      unit: 'kg',
      color: 'text-success',
      bgColor: 'bg-success/10'
    },
    {
      icon: <Droplets className="w-5 h-5" />,
      label: 'Water Saved',
      value: impact.waterSaved || 0,
      unit: 'L',
      color: 'text-primary',
      bgColor: 'bg-primary/10'
    },
    {
      icon: <Trash2 className="w-5 h-5" />,
      label: 'Waste Reduced',
      value: impact.wasteReduced || 0,
      unit: 'kg',
      color: 'text-warning',
      bgColor: 'bg-warning/10'
    },
    {
      icon: <Zap className="w-5 h-5" />,
      label: 'Energy Saved',
      value: impact.energySaved || 0,
      unit: 'kWh',
      color: 'text-accent',
      bgColor: 'bg-accent/10'
    }
  ]
  
  return (
    <Card className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold text-textPrimary">
          {isGlobal ? 'Community Impact' : 'Your Impact'}
        </h3>
        {isGlobal && (
          <div className="text-sm text-textSecondary">
            {globalImpact.totalUsers?.toLocaleString()} eco-warriors
          </div>
        )}
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        {impactItems.map((item, index) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className="bg-surface/50 rounded-lg p-4"
          >
            <div className="flex items-center space-x-3">
              <div className={`p-2 rounded-md ${item.bgColor} ${item.color}`}>
                {item.icon}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-textSecondary truncate">{item.label}</p>
                <p className="text-lg font-semibold text-textPrimary">
                  {item.value.toLocaleString(undefined, { 
                    minimumFractionDigits: 1, 
                    maximumFractionDigits: 1 
                  })}
                  <span className="text-sm text-textSecondary ml-1">{item.unit}</span>
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      
      {isGlobal && (
        <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg p-4 border border-primary/20">
          <p className="text-sm text-textSecondary mb-1">Collective Achievement</p>
          <p className="text-lg font-semibold text-textPrimary">
            Together we've saved the equivalent of{' '}
            <span className="text-primary">
              {Math.floor((impact.co2Saved || 0) / 22)} trees planted
            </span>
          </p>
        </div>
      )}
    </Card>
  )
}

export default ImpactDashboard