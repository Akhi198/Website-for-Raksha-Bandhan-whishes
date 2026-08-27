import { useState } from 'react'

type Props = { src: string; alt: string; className?: string }

export function ImageWithFallback({ src, alt, className = '' }: Props) {
  const [failed, setFailed] = useState(false)
  const initials = alt.split(' ').map(word => word[0]).join('').slice(0, 2)
  if (failed || !src) return <div className={`image-fallback ${className}`} role="img" aria-label={alt}>{initials}</div>
  return <img className={className} src={src} alt={alt} onError={() => setFailed(true)} />
}
