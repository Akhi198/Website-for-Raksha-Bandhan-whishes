import { motion, useReducedMotion } from 'framer-motion'

export function Celebration() {
  const reduced = useReducedMotion()
  const pieces = Array.from({ length: 32 }, (_, i) => ({ i, left: `${(i * 37) % 100}%`, delay: (i % 9) * .13, icon: i % 3 === 0 ? '♥' : i % 3 === 1 ? '✦' : '❀' }))
  return <div className="celebration" aria-hidden="true">{pieces.map(piece => <motion.span key={piece.i} style={{ left: piece.left, color: ['#d33f62', '#f2b84b', '#b94d71'][piece.i % 3] }} initial={{ y: -30, opacity: 0 }} animate={reduced ? { opacity: .55 } : { y: '105vh', opacity: [0, 1, 1, 0], rotate: piece.i * 31 }} transition={{ duration: 3.7 + (piece.i % 4) * .25, delay: piece.delay, repeat: Infinity, repeatDelay: 1 }}>{piece.icon}</motion.span>)}</div>
}
