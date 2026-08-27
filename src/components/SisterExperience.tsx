import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, Gift, Heart, Sparkles, Star } from 'lucide-react'
import type { Sister } from '../data/sisters'
import { Gallery } from './Gallery'
import { Celebration } from './Celebration'
import { ImageWithFallback } from './ImageWithFallback'

export function SisterExperience({ sister, onBack }: { sister: Sister; onBack: () => void }) {
  const reduced = useReducedMotion(); const [surprise, setSurprise] = useState(false)
  return <main className="experience"><Celebration />
    <button className="back-button" onClick={onBack}><ArrowLeft size={18} /> All sisters</button>
    <section className="personal-hero">
      <motion.div className="hero-portrait" initial={reduced ? false : { opacity: 0, scale: .9 }} animate={{ opacity: 1, scale: 1 }}><ImageWithFallback src={sister.profilePhoto} alt={sister.name} /></motion.div>
      <motion.div className="personal-copy" initial={reduced ? false : { opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .12 }}>
        <p className="eyebrow"><Heart size={15} fill="currentColor" /> A note made for you</p><h1>Dear {sister.name},</h1><p className="lead">{sister.shortMessage}</p>{sister.nickname && <span className="script">{sister.nickname}</span>}
      </motion.div>
    </section>
    <section className="section letter-section"><p className="eyebrow"><Sparkles size={15} /> From my heart</p><h2>A small letter, with a very big feeling</h2><motion.p className="letter" initial={reduced ? false : { opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>{sister.longMessage}</motion.p></section>
    <Gallery photos={sister.photos} name={sister.name} />
    <section className="section"><p className="eyebrow"><Star size={15} /> The things we love</p><h2>So beautifully you</h2><div className="qualities">{sister.qualities.map((quality, i) => <motion.div key={quality} initial={reduced ? false : { opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .09 }}><Heart size={18} fill="currentColor" />{quality}</motion.div>)}</div></section>
    <section className="section timeline-section"><p className="eyebrow">Our story</p><h2>Moments I keep close</h2><div className="timeline">{sister.memories.map((memory, i) => <motion.article key={memory.title} initial={reduced ? false : { opacity: 0, x: -14 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * .11 }}><span>{memory.year}</span><div><h3>{memory.title}</h3><p>{memory.description}</p></div></motion.article>)}</div></section>
    <section className="final-section"><Gift size={31} /><p className="eyebrow">One last thing</p><h2>There is a little surprise for you</h2><button className="surprise-button" onClick={() => setSurprise(true)} disabled={surprise}>{surprise ? 'For you, always ❤️' : 'Open your surprise'}</button>{surprise && <motion.p className="final-message" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>{sister.finalSurprise}</motion.p>}</section>
  </main>
}
