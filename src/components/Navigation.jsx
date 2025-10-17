import { motion } from 'framer-motion'
import { Home, Target, Users, User, Leaf } from 'lucide-react'
import { useAppStore } from '../stores/appStore'

const Navigation = () => {
  const { activeTab, setActiveTab } = useAppStore()
  
  const navItems = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'challenges', icon: Target, label: 'Challenges' },
    { id: 'impact', icon: Leaf, label: 'Impact' },
    { id: 'community', icon: Users, label: 'Community' },
    { id: 'profile', icon: User, label: 'Profile' }
  ]
  
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-cardBg border-t border-primary/10 z-50">
      <div className="max-w-screen-sm mx-auto px-4">
        <div className="flex items-center justify-around py-2">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = activeTab === item.id
            
            return (
              <motion.button
                key={item.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveTab(item.id)}
                className={`flex flex-col items-center space-y-1 py-2 px-3 rounded-lg transition-colors min-w-0 ${
                  isActive 
                    ? 'text-primary bg-primary/10' 
                    : 'text-textSecondary hover:text-textPrimary hover:bg-surface/50'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-xs font-medium truncate">{item.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-primary rounded-full"
                  />
                )}
              </motion.button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default Navigation