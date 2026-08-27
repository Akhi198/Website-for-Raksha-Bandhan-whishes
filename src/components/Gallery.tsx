import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Camera, X } from 'lucide-react'
import { ImageWithFallback } from './ImageWithFallback'

export function Gallery({ photos, name }: { photos: string[]; name: string }) {
  const [selected, setSelected] = useState<number | null>(null)
  useEffect(() => {
    const close = (event: KeyboardEvent) => event.key === 'Escape' && setSelected(null)
    window.addEventListener('keydown', close); return () => window.removeEventListener('keydown', close)
  }, [])
  return <section className="section gallery-section" aria-labelledby="gallery-title">
    <p className="eyebrow"><Camera size={15} /> Little snapshots</p><h2 id="gallery-title">Memories in frames</h2>
    <div className="gallery-grid">{photos.map((photo, i) => <button key={photo} onClick={() => setSelected(i)} aria-label={`View photo ${i + 1} of ${name}`}><ImageWithFallback src={photo} alt={`${name} memory ${i + 1}`} /></button>)}</div>
    <AnimatePresence>{selected !== null && <motion.div className="lightbox" role="dialog" aria-modal="true" aria-label={`${name} photo ${selected + 1}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelected(null)}>
      <motion.div initial={{ scale: .94 }} animate={{ scale: 1 }} onClick={event => event.stopPropagation()}><ImageWithFallback src={photos[selected]} alt={`${name} memory ${selected + 1}`} /><button className="close-button" onClick={() => setSelected(null)} aria-label="Close photo"><X /></button></motion.div>
    </motion.div>}</AnimatePresence>
  </section>
}
