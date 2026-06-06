import { useEffect, useRef, useState } from 'react'
import { FallingPetals, FloatingHearts } from './components/FloatingDecor'
import InvitationPage from './components/InvitationPage'
import LoveLetter from './components/LoveLetter'
import MusicPlayer from './components/MusicPlayer'

export default function App() {
  const [accepted, setAccepted] = useState(false)
  const [showLetter, setShowLetter] = useState(false)
  const [playSignal, setPlaySignal] = useState(0)
  const letterRef = useRef<HTMLDivElement>(null)

  const handleAccept = () => {
    setAccepted(true)
    setPlaySignal((n) => n + 1) // start the song on her "yes" gesture
  }

  // reveal the love letter after the ~10s celebration, then glide to it
  useEffect(() => {
    if (!accepted) return
    const t = setTimeout(() => {
      setShowLetter(true)
      requestAnimationFrame(() =>
        setTimeout(
          () => letterRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
          400,
        ),
      )
    }, 10500)
    return () => clearTimeout(t)
  }, [accepted])

  return (
    <div className={`app ${accepted ? 'scrollable' : ''}`}>
      <FloatingHearts count={16} />
      <FallingPetals count={12} />

      <InvitationPage onAccept={handleAccept} />

      {showLetter && (
        <div ref={letterRef}>
          <LoveLetter />
        </div>
      )}

      <MusicPlayer playSignal={playSignal} />
    </div>
  )
}
