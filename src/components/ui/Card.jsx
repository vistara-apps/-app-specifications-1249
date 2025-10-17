import { motion } from 'framer-motion'

const Card = ({ children, className = '', hover = false, ...props }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      whileHover={hover ? { y: -2, boxShadow: '0 12px 36px hsla(142, 76%, 36%, 0.2)' } : {}}
      className={`bg-cardBg border border-primary/10 rounded-lg p-md shadow-card ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export default Card