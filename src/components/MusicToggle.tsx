import { useRef, useState } from 'react'
import { Music, VolumeX } from 'lucide-react'

export function MusicToggle() {
  const audio = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)
  const [unavailable, setUnavailable] = useState(false)
  const toggle = async () => {
    if (!audio.current) return
    if (playing) { audio.current.pause(); setPlaying(false); return }
    try { await audio.current.play(); setPlaying(true) } catch { setUnavailable(true) }
  }
  return <>
    <audio ref={audio} loop preload="none" onEnded={() => setPlaying(false)} onError={() => setUnavailable(true)}>
      <source src="/music/raksha-bandhan.mp3" type="audio/mpeg" />
    </audio>
    <button className="music-toggle" onClick={toggle} aria-pressed={playing} aria-label={playing ? 'Pause background music' : 'Play background music'}>
      {playing ? <Music size={17} /> : <VolumeX size={17} />} <span>{playing ? 'Music on' : 'Music'}</span>
    </button>
    {unavailable && <span className="sr-only" aria-live="polite">Music file is not available.</span>}
  </>
}
