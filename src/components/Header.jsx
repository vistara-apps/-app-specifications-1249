import { motion } from 'framer-motion'
import { LogOut, Wallet } from 'lucide-react'
import Button from './ui/Button'
import { useAbstractWallet } from '../hooks/useAbstractWallet'

const Header = () => {
  const { isConnected, isLoggingIn, address, login, logout } = useAbstractWallet()
  
  return (
    <header className="sticky top-0 z-40 bg-bg/80 backdrop-blur-lg border-b border-primary/10">
      <div className="max-w-screen-sm mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center space-x-3"
          >
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">E</span>
            </div>
            <div>
              <h1 className="text-lg font-bold text-textPrimary">EcoQuest</h1>
              <p className="text-xs text-textSecondary">Gamify your green journey</p>
            </div>
          </motion.div>
          
          <div className="flex items-center space-x-2">
            {isConnected ? (
              <div className="flex items-center space-x-2">
                <div className="hidden sm:block text-right">
                  <p className="text-xs text-textSecondary">Connected</p>
                  <p className="text-xs text-textPrimary font-mono">
                    {address?.slice(0, 6)}...{address?.slice(-4)}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={logout}
                  className="p-2"
                >
                  <LogOut className="w-4 h-4" />
                </Button>
              </div>
            ) : (
              <Button
                variant="primary"
                size="sm"
                loading={isLoggingIn}
                onClick={login}
                className="flex items-center space-x-2"
              >
                <Wallet className="w-4 h-4" />
                <span>Connect Wallet</span>
              </Button>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header