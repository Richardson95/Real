import { useMemo } from 'react'

const HEARTS = ['❤️', '💖', '💕', '💗', '💓', '💞', '💘', '🌹', '🌸', '🌺', '🌷', '💐', '✨', '💝']
const PETALS = ['🌸', '🌷', '🌺', '🌹', '💮', '🏵️']

type Item = {
  left: number
  size: number
  delay: number
  duration: number
  emoji: string
  rotate: number
  opacity: number
}

/** Hearts & flowers drifting gently upward — always on, behind the content. */
export function FloatingHearts({ count = 18 }: { count?: number }) {
  const items = useMemo<Item[]>(
    () =>
      Array.from({ length: count }, () => ({
        left: Math.random() * 100,
        size: 16 + Math.random() * 26,
        delay: Math.random() * 14,
        duration: 12 + Math.random() * 12,
        emoji: HEARTS[Math.floor(Math.random() * HEARTS.length)],
        rotate: (Math.random() > 0.5 ? 1 : -1) * (180 + Math.random() * 260),
        opacity: 0.55 + Math.random() * 0.4,
      })),
    [count],
  )

  return (
    <div className="float-layer" aria-hidden>
      {items.map((it, i) => (
        <span
          key={i}
          className="floating-emoji"
          style={{
            left: `${it.left}%`,
            fontSize: `${it.size}px`,
            animation: `floatUp ${it.duration}s linear ${it.delay}s infinite`,
            ['--r' as string]: `${it.rotate}deg`,
            ['--o' as string]: it.opacity,
          }}
        >
          {it.emoji}
        </span>
      ))}
    </div>
  )
}

/** Soft flower petals falling from the top, drifting sideways. */
export function FallingPetals({ count = 14 }: { count?: number }) {
  const items = useMemo<Item[]>(
    () =>
      Array.from({ length: count }, () => ({
        left: Math.random() * 100,
        size: 14 + Math.random() * 20,
        delay: Math.random() * 12,
        duration: 9 + Math.random() * 10,
        emoji: PETALS[Math.floor(Math.random() * PETALS.length)],
        rotate: 540,
        opacity: 0.85,
      })),
    [count],
  )

  return (
    <div className="float-layer" aria-hidden>
      {items.map((it, i) => (
        <span
          key={i}
          className="petal"
          style={{
            left: `${it.left}%`,
            fontSize: `${it.size}px`,
            animation: `petalFall ${it.duration}s linear ${it.delay}s infinite`,
            ['--drift' as string]: `${(Math.random() > 0.5 ? 1 : -1) * (30 + Math.random() * 80)}px`,
          }}
        >
          {it.emoji}
        </span>
      ))}
    </div>
  )
}
