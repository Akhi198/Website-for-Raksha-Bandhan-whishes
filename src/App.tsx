import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Heart, Sparkles } from 'lucide-react'
import { useEffect, useState } from 'react'
import { sisters, type Sister } from './data/sisters'
import { MusicToggle } from './components/MusicToggle'
import { SisterCard } from './components/SisterCard'
import { SisterExperience } from './components/SisterExperience'

export default function App() {
  const [selected, setSelected] = useState<Sister | null>(null); const reduced = useReducedMotion()
  useEffect(() => { window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' }) }, [selected, reduced])
  return <><MusicToggle /><AnimatePresence mode="wait">
    {selected ? <motion.div key={selected.id} initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><SisterExperience sister={selected} onBack={() => setSelected(null)} /></motion.div> :
      <motion.main key="home" className="home" initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
        <section className="home-hero"><div className="rakhi" aria-hidden="true">✦</div><p className="eyebrow"><Heart size={15} fill="currentColor" /> Raksha Bandhan 2026</p><h1>Meri 5 sabse special <em>behno</em> ke naam <span>❤️</span></h1><p>A little corner of the internet made only for the five wonderful girls who make our family feel like home.</p><div className="scroll-hint"><Sparkles size={16} /> Choose your name to unwrap your surprise</div></section>
        <section className="selection" aria-labelledby="sister-selection"><p className="eyebrow">Five stories, one beautiful bond</p><h2 id="sister-selection">Pick your little surprise</h2><div className="sisters-grid">{sisters.map((sister, i) => <SisterCard key={sister.id} sister={sister} index={i} onSelect={() => setSelected(sister)} />)}</div></section>
        <footer>Made with all my love, for my sisters <Heart size={15} fill="currentColor" /></footer>
      </motion.main>}
  </AnimatePresence></>
}
