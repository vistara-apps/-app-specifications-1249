import { motion, AnimatePresence } from 'framer-motion'
import Header from './components/Header'
import Navigation from './components/Navigation'
import HomeScreen from './components/screens/HomeScreen'
import ChallengesScreen from './components/screens/ChallengesScreen'
import ImpactScreen from './components/screens/ImpactScreen'
import CommunityScreen from './components/screens/CommunityScreen'
import ProfileScreen from './components/screens/ProfileScreen'
import Button from './components/ui/Button'
import Card from './components/ui/Card'
import { useAbstractWallet } from './hooks/useAbstractWallet'
import { useAppStore } from './stores/appStore'

const WelcomeScreen = () => {
  const { login, isLoggingIn } = useAbstractWallet()
  
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full"
      >
        <Card className="text-center space-y-6">
          <div className="space-y-4">
            <div className="w-20 h-20 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto">
              <span className="text-white text-3xl font-bold">E</span>
            </div>
            <div>
              <h1 className="text-3xl font-bold text-textPrimary">EcoQuest</h1>
              <p className="text-textSecondary">Gamify your green journey, impact the planet!</p>
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="text-left space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-success/10 rounded-full flex items-center justify-center">
                  <span className="text-success">🎯</span>
                </div>
                <p className="text-textSecondary text-sm">Complete personalized eco-challenges</p>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="text-primary">🏆</span>
                </div>
                <p className="text-textSecondary text-sm">Earn points and level up your impact</p>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-warning/10 rounded-full flex items-center justify-center">
                  <span className="text-warning">🌍</span>
                </div>
                <p className="text-textSecondary text-sm">Join a global community of eco-warriors</p>
              </div>
            </div>
          </div>
          
          <Button
            variant="primary"
            size="lg"
            className="w-full"
            loading={isLoggingIn}
            onClick={login}
          >
            Connect Wallet to Start
          </Button>
          
          <p className="text-xs text-textSecondary">
            Powered by Abstract Global Wallet • Gasless transactions
          </p>
        </Card>
      </motion.div>
    </div>
  )
}

function App() {
  const { isConnected } = useAbstractWallet()
  const { activeTab } = useAppStore()
  
  const screens = {
    home: HomeScreen,
    challenges: ChallengesScreen,
    impact: ImpactScreen,
    community: CommunityScreen,
    profile: ProfileScreen
  }
  
  const CurrentScreen = screens[activeTab] || HomeScreen
  
  if (!isConnected) {
    return <WelcomeScreen />
  }
  
  return (
    <div className="min-h-screen bg-bg">
      <Header />
      <main className="max-w-screen-sm mx-auto px-4 pt-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
          >
            <CurrentScreen />
          </motion.div>
        </AnimatePresence>
      </main>
      <Navigation />
    </div>
  )
}

export default App