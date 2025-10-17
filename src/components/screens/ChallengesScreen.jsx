import { motion } from 'framer-motion'
import { Filter, Plus } from 'lucide-react'
import { useState } from 'react'
import Card from '../ui/Card'
import Button from '../ui/Button'
import ChallengeCard from '../ChallengeCard'
import { useAppStore } from '../../stores/appStore'

const ChallengesScreen = () => {
  const { challenges } = useAppStore()
  const [filter, setFilter] = useState('all')
  
  const filters = [
    { id: 'all', label: 'All' },
    { id: 'suggested', label: 'Suggested' },
    { id: 'accepted', label: 'Active' },
    { id: 'completed', label: 'Completed' }
  ]
  
  const filteredChallenges = filter === 'all' 
    ? challenges 
    : challenges.filter(c => c.status === filter)
  
  return (
    <div className="space-y-6 pb-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h2 className="text-2xl font-bold text-textPrimary">Challenges</h2>
          <p className="text-textSecondary">Complete challenges to earn rewards and make an impact</p>
        </div>
        <Button variant="primary" size="sm" className="p-2">
          <Plus className="w-4 h-4" />
        </Button>
      </motion.div>
      
      <Card className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-textPrimary">Filter Challenges</h3>
          <Filter className="w-4 h-4 text-textSecondary" />
        </div>
        <div className="flex space-x-2 overflow-x-auto">
          {filters.map(filterOption => (
            <Button
              key={filterOption.id}
              variant={filter === filterOption.id ? 'primary' : 'secondary'}
              size="sm"
              onClick={() => setFilter(filterOption.id)}
              className="whitespace-nowrap"
            >
              {filterOption.label}
            </Button>
          ))}
        </div>
      </Card>
      
      <div className="space-y-4">
        {filteredChallenges.length > 0 ? (
          filteredChallenges.map(challenge => (
            <ChallengeCard key={challenge.id} challenge={challenge} />
          ))
        ) : (
          <Card className="text-center py-8">
            <p className="text-textSecondary">No challenges found for the selected filter.</p>
            <Button 
              variant="primary" 
              className="mt-4"
              onClick={() => setFilter('all')}
            >
              View All Challenges
            </Button>
          </Card>
        )}
      </div>
    </div>
  )
}

export default ChallengesScreen