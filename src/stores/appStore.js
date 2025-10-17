import { create } from 'zustand'

const initialChallenges = [
  {
    id: 1,
    name: "Energy Saver Challenge",
    description: "Reduce your daily energy consumption by 10% this week",
    category: "Energy",
    difficulty: "Easy",
    rewardPoints: 50,
    rewardXP: 25,
    duration: 7,
    isActive: true,
    aiGenerated: true,
    status: "suggested",
    impactEstimation: { co2Saved: 2.5, energySaved: 5 }
  },
  {
    id: 2,
    name: "Zero Waste Lunch",
    description: "Pack a completely waste-free lunch for 5 consecutive days",
    category: "Waste",
    difficulty: "Medium",
    rewardPoints: 75,
    rewardXP: 40,
    duration: 5,
    isActive: true,
    aiGenerated: true,
    status: "suggested",
    impactEstimation: { wasteReduced: 0.5, co2Saved: 1.2 }
  },
  {
    id: 3,
    name: "Bike to Work Week",
    description: "Use your bike or walk for all commutes this week",
    category: "Transport",
    difficulty: "Hard",
    rewardPoints: 100,
    rewardXP: 60,
    duration: 7,
    isActive: true,
    aiGenerated: true,
    status: "suggested",
    impactEstimation: { co2Saved: 15.2, kmSaved: 50 }
  }
]

const initialBadges = [
  {
    id: 1,
    name: "First Steps",
    description: "Complete your first eco-challenge",
    imageUrl: "🌱",
    criteria: { challengesCompleted: 1 }
  },
  {
    id: 2,
    name: "Energy Guardian",
    description: "Save 50kg of CO2 through energy actions",
    imageUrl: "⚡",
    criteria: { co2Saved: 50 }
  },
  {
    id: 3,
    name: "Community Hero",
    description: "Be in the top 10 leaderboard for a week",
    imageUrl: "🏆",
    criteria: { topRank: 10 }
  }
]

export const useAppStore = create((set, get) => ({
  // User state
  user: {
    abstractWalletAddress: null,
    username: null,
    level: 1,
    experiencePoints: 0,
    totalEcoPoints: 0,
    location: null,
    preferences: {}
  },
  
  // Challenges
  challenges: initialChallenges,
  userChallenges: [],
  
  // Actions and impact
  ecoActions: [],
  totalImpact: {
    co2Saved: 0,
    waterSaved: 0,
    wasteReduced: 0,
    energySaved: 0
  },
  
  // Community
  leaderboard: [],
  globalImpact: {
    totalUsers: 1247,
    co2Saved: 15420.5,
    waterSaved: 8934.2,
    wasteReduced: 2156.8
  },
  
  // Badges
  badges: initialBadges,
  userBadges: [],
  
  // UI state
  isConnected: false,
  isLoading: false,
  activeTab: 'home',
  
  // Actions
  setUser: (userData) => set({ user: { ...get().user, ...userData } }),
  
  setConnected: (connected) => set({ isConnected: connected }),
  
  setActiveTab: (tab) => set({ activeTab: tab }),
  
  acceptChallenge: (challengeId) => {
    const challenge = get().challenges.find(c => c.id === challengeId)
    if (challenge) {
      const userChallenge = {
        id: Date.now(),
        challengeId,
        status: 'accepted',
        startDate: new Date(),
        endDate: new Date(Date.now() + challenge.duration * 24 * 60 * 60 * 1000)
      }
      set({ 
        userChallenges: [...get().userChallenges, userChallenge],
        challenges: get().challenges.map(c => 
          c.id === challengeId ? { ...c, status: 'accepted' } : c
        )
      })
    }
  },
  
  completeChallenge: (challengeId) => {
    const challenge = get().challenges.find(c => c.id === challengeId)
    if (challenge) {
      const newXP = get().user.experiencePoints + challenge.rewardXP
      const newPoints = get().user.totalEcoPoints + challenge.rewardPoints
      const newLevel = Math.floor(newXP / 100) + 1
      
      set({
        user: {
          ...get().user,
          experiencePoints: newXP,
          totalEcoPoints: newPoints,
          level: newLevel
        },
        userChallenges: get().userChallenges.map(uc =>
          uc.challengeId === challengeId ? { ...uc, status: 'completed' } : uc
        ),
        challenges: get().challenges.map(c =>
          c.id === challengeId ? { ...c, status: 'completed' } : c
        ),
        totalImpact: {
          ...get().totalImpact,
          co2Saved: get().totalImpact.co2Saved + (challenge.impactEstimation.co2Saved || 0),
          waterSaved: get().totalImpact.waterSaved + (challenge.impactEstimation.waterSaved || 0),
          wasteReduced: get().totalImpact.wasteReduced + (challenge.impactEstimation.wasteReduced || 0),
          energySaved: get().totalImpact.energySaved + (challenge.impactEstimation.energySaved || 0)
        }
      })
      
      // Check for new badges
      get().checkBadges()
    }
  },
  
  logEcoAction: (actionData) => {
    const action = {
      id: Date.now(),
      ...actionData,
      timestamp: new Date(),
      isVerified: true
    }
    
    const newXP = get().user.experiencePoints + (actionData.xpEarned || 10)
    const newPoints = get().user.totalEcoPoints + (actionData.ecoPointsEarned || 20)
    const newLevel = Math.floor(newXP / 100) + 1
    
    set({
      ecoActions: [...get().ecoActions, action],
      user: {
        ...get().user,
        experiencePoints: newXP,
        totalEcoPoints: newPoints,
        level: newLevel
      },
      totalImpact: {
        ...get().totalImpact,
        co2Saved: get().totalImpact.co2Saved + (actionData.estimatedImpact?.co2Saved || 0),
        waterSaved: get().totalImpact.waterSaved + (actionData.estimatedImpact?.waterSaved || 0),
        wasteReduced: get().totalImpact.wasteReduced + (actionData.estimatedImpact?.wasteReduced || 0),
        energySaved: get().totalImpact.energySaved + (actionData.estimatedImpact?.energySaved || 0)
      }
    })
  },
  
  checkBadges: () => {
    const state = get()
    const completedChallenges = state.userChallenges.filter(uc => uc.status === 'completed').length
    
    // Check for "First Steps" badge
    if (completedChallenges >= 1 && !state.userBadges.find(ub => ub.badgeId === 1)) {
      set({
        userBadges: [...state.userBadges, { 
          id: Date.now(), 
          badgeId: 1, 
          unlockedDate: new Date() 
        }]
      })
    }
    
    // Check for "Energy Guardian" badge
    if (state.totalImpact.co2Saved >= 50 && !state.userBadges.find(ub => ub.badgeId === 2)) {
      set({
        userBadges: [...state.userBadges, { 
          id: Date.now(), 
          badgeId: 2, 
          unlockedDate: new Date() 
        }]
      })
    }
  },
  
  generateLeaderboard: () => {
    const mockUsers = [
      { username: "EcoWarrior", totalEcoPoints: 1250, level: 13 },
      { username: "GreenThumb", totalEcoPoints: 1100, level: 12 },
      { username: "SustainableSam", totalEcoPoints: 980, level: 10 },
      { username: "ClimateChamp", totalEcoPoints: 875, level: 9 },
      { username: get().user.username || "You", totalEcoPoints: get().user.totalEcoPoints, level: get().user.level }
    ].sort((a, b) => b.totalEcoPoints - a.totalEcoPoints)
    
    set({ leaderboard: mockUsers })
  }
}))