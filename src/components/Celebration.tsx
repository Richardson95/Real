import { useEffect, useMemo } from 'react'
import confetti from 'canvas-confetti'

const BALLOON_COLORS = [
  'linear-gradient(135deg,#ff8fb1,#ff2e74)',
  'linear-gradient(135deg,#ffd36e,#ff9a3d)',
  'linear-gradient(135deg,#b388ff,#7c4dff)',
  'linear-gradient(135deg,#7ee8c8,#2bbf9b)',
  'linear-gradient(135deg,#ff6a9a,#d6156b)',
  'linear-gradient(135deg,#8ec5ff,#4d8cff)',
]

const DROPS = ['❤️', '💖', '💕', '🌹', '🌸', '🎉', '🎊', '✨', '💐', '💝', '🎈', '🌺']

/**
 * A ~10 second celebration: confetti cannons + rising balloons + raining
 * hearts/flowers. Mount it when she says yes; it cleans itself up.
 */
export default function Celebration({ duration = 10000 }: { duration?: number }) {
  const balloons = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => ({
        left: (i / 16) * 100 + (Math.random() * 6 - 3),
        delay: Math.random() * 4,
        dur: 6 + Math.random() * 5,
        color: BALLOON_COLORS[i % BALLOON_COLORS.length],
        sway: (Math.random() > 0.5 ? 1 : -1) * (20 + Math.random() * 50),
        scale: 0.7 + Math.random() * 0.7,
      })),
    [],
  )

  const drops = useMemo(
    () =>
      Array.from({ length: 40 }, () => ({
        left: Math.random() * 100,
        delay: Math.random() * 8,
        dur: 4 + Math.random() * 5,
        size: 18 + Math.random() * 24,
        emoji: DROPS[Math.floor(Math.random() * DROPS.length)],
        spin: (Math.random() > 0.5 ? 1 : -1) * (180 + Math.random() * 360),
      })),
    [],
  )

  useEffect(() => {
    const end = Date.now() + duration
    const colors = ['#ff2e74', '#ffd36e', '#ff8fb1', '#b388ff', '#7ee8c8']

    // initial big burst
    confetti({ particleCount: 160, spread: 90, origin: { y: 0.6 }, colors })

    const heart = confetti.shapeFromText
      ? confetti.shapeFromText({ text: '❤️', scalar: 2 })
      : undefined

    const interval = window.setInterval(() => {
      if (Date.now() > end) {
        window.clearInterval(interval)
        return
      }
      confetti({
        particleCount: 6,
        angle: 60,
        spread: 70,
        origin: { x: 0, y: 0.7 },
        colors,
        shapes: heart ? [heart] : undefined,
        scalar: 1.4,
      })
      confetti({
        particleCount: 6,
        angle: 120,
        spread: 70,
        origin: { x: 1, y: 0.7 },
        colors,
        shapes: heart ? [heart] : undefined,
        scalar: 1.4,
      })
    }, 250)

    return () => window.clearInterval(interval)
  }, [duration])

  return (
    <div aria-hidden>
      {balloons.map((b, i) => (
        <span
          key={`b${i}`}
          className="balloon"
          style={{
            left: `${b.left}%`,
            background: b.color,
            transform: `scale(${b.scale})`,
            animation: `balloonRise ${b.dur}s ease-in ${b.delay}s infinite`,
            ['--sway' as string]: `${b.sway}px`,
          }}
        />
      ))}
      {drops.map((d, i) => (
        <span
          key={`d${i}`}
          className="drop"
          style={{
            left: `${d.left}%`,
            fontSize: `${d.size}px`,
            animation: `dropDown ${d.dur}s linear ${d.delay}s infinite`,
            ['--spin' as string]: `${d.spin}deg`,
          }}
        >
          {d.emoji}
        </span>
      ))}
    </div>
  )
}
