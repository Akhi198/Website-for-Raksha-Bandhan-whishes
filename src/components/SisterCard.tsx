import { motion, useReducedMotion } from 'framer-motion'
import type { Sister } from '../data/sisters'
import { ImageWithFallback } from './ImageWithFallback'

export function SisterCard({ sister, index, onSelect }: { sister: Sister; index: number; onSelect: () => void }) {
  const reduced = useReducedMotion()
  return <motion.button className="sister-card" onClick={onSelect} aria-label={`Open ${sister.name}'s surprise`}
    initial={reduced ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.09 }} whileHover={reduced ? undefined : { y: -7 }}>
    <ImageWithFallback src={sister.profilePhoto} alt={sister.name} className="card-photo" />
    <span className="card-overlay" />
    <span className="card-copy"><strong>{sister.name}</strong>{sister.nickname && <em>{sister.nickname}</em>}</span>
  </motion.button>
}
