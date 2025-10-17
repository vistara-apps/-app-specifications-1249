import { useLoginWithAbstract, useLogout, useAbstractClient } from '@abstract-foundation/agw-react'
import { useAccount } from 'wagmi'
import { useEffect } from 'react'
import { useAppStore } from '../stores/appStore'

export const useAbstractWallet = () => {
  const { address, isConnected } = useAccount()
  const { login, isPending: isLoggingIn } = useLoginWithAbstract()
  const { logout } = useLogout()
  const { data: abstractClient } = useAbstractClient()
  const { setUser, setConnected } = useAppStore()

  useEffect(() => {
    if (isConnected && address) {
      setConnected(true)
      setUser({ 
        abstractWalletAddress: address,
        username: `User${address.slice(-4)}`
      })
    } else {
      setConnected(false)
    }
  }, [isConnected, address, setConnected, setUser])

  const handleLogin = async () => {
    try {
      await login()
    } catch (error) {
      console.error('Login failed:', error)
    }
  }

  const handleLogout = async () => {
    try {
      await logout()
      setConnected(false)
      setUser({
        abstractWalletAddress: null,
        username: null,
        level: 1,
        experiencePoints: 0,
        totalEcoPoints: 0
      })
    } catch (error) {
      console.error('Logout failed:', error)
    }
  }

  return {
    address,
    isConnected,
    isLoggingIn,
    abstractClient,
    login: handleLogin,
    logout: handleLogout
  }
}