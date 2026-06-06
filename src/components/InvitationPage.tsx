import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Celebration from './Celebration'

const RESTO_THUMBS = [
  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=180&q=70&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=180&q=70&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=180&q=70&auto=format&fit=crop',
]
const RESTO_HERO =
  'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=320&q=75&auto=format&fit=crop'

const DATES = [
  { day: '13th', mon: 'June' },
  { day: '20th', mon: 'June' },
]

const NO_LABELS = [
  'No 🙈',
  'Are you sure? 🥺',
  'Catch me first! 🏃‍♀️',
  'Pretty please? 💗',
  'Last chance… 😅',
  'Okay — Yes! 💖',
]

export default function InvitationPage({ onAccept }: { onAccept: () => void }) {
  const [chosen, setChosen] = useState(0)
  const [confirmed, setConfirmed] = useState(false)
  const [dodges, setDodges] = useState(0)
  const [noPos, setNoPos] = useState<{ x: number; y: number } | null>(null)
  const yesRef = useRef<HTMLButtonElement>(null)

  // Move the "No" button somewhere new — biased to hover near the Yes button.
  const evade = () => {
    const next = dodges + 1
    setDodges(next)

    const yes = yesRef.current?.getBoundingClientRect()
    const vw = window.innerWidth
    const vh = window.innerHeight
    const bw = 150
    const bh = 60

    let x: number
    let y: number
    if (yes) {
      // place it on a ring around the Yes button, kept on-screen
      const angle = Math.random() * Math.PI * 2
      const radius = 90 + Math.random() * 130
      x = yes.left + yes.width / 2 + Math.cos(angle) * radius - bw / 2
      y = yes.top + yes.height / 2 + Math.sin(angle) * radius - bh / 2
    } else {
      x = Math.random() * (vw - bw)
      y = Math.random() * (vh - bh)
    }
    x = Math.max(12, Math.min(vw - bw - 12, x))
    y = Math.max(12, Math.min(vh - bh - 12, y))
    setNoPos({ x, y })
  }

  const handleNo = () => {
    if (dodges >= 5) {
      // it has given up — now it means Yes too 💕
      accept()
      return
    }
    evade()
  }

  const accept = () => {
    setConfirmed(true)
    onAccept()
  }

  const noLabel = NO_LABELS[Math.min(dodges, NO_LABELS.length - 1)]
  const noJumping = noPos !== null
  const surrendered = dodges >= 5

  return (
    <div className="stage">
      <AnimatePresence mode="wait">
        {!confirmed ? (
          <motion.div
            key="ask"
            className="glass"
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <motion.div
              className="eyebrow"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              💌 A little question for you 💌
            </motion.div>

            <h1 className="title" style={{ marginTop: 10 }}>
              My dearest Tinuade
            </h1>

            <p className="lead" style={{ marginTop: 14 }}>
              Would you do me the honour of going on a date with me to{' '}
              <b style={{ color: 'var(--deep)' }}>Cactus Restaurant</b> in beautiful Victoria
              Island? Pick the day that makes your heart smile 💕
            </p>

            <div className="chips">
              {DATES.map((d, i) => (
                <button
                  key={d.day}
                  className={`chip ${chosen === i ? 'active' : ''}`}
                  onClick={() => setChosen(i)}
                >
                  <span className="day">{d.day}</span>
                  <span className="mon">{d.mon}</span>
                  {chosen === i && <span style={{ fontSize: 16 }}>💖</span>}
                </button>
              ))}
            </div>

            <p className="script" style={{ fontSize: 22, marginTop: 6 }}>
              So… will you be my date? 🥰
            </p>

            <div className="btn-row">
              <motion.button
                ref={yesRef}
                className="btn btn-yes pulse"
                onClick={accept}
                whileTap={{ scale: 0.94 }}
              >
                Yes, I'd love to! 💍
              </motion.button>

              {!surrendered ? (
                <motion.button
                  className="btn btn-no"
                  onClick={handleNo}
                  onMouseEnter={evade}
                  onTouchStart={(e) => {
                    // phones have no hover — run from her finger the moment she reaches it
                    e.preventDefault()
                    handleNo()
                  }}
                  animate={
                    noJumping
                      ? { position: 'fixed', left: noPos!.x, top: noPos!.y, zIndex: 40 }
                      : {}
                  }
                  transition={{ type: 'spring', stiffness: 500, damping: 22 }}
                >
                  {noLabel}
                </motion.button>
              ) : (
                <motion.button
                  className="btn btn-yes"
                  onClick={accept}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  style={noJumping ? { position: 'fixed', left: noPos!.x, top: noPos!.y } : {}}
                >
                  Okay — Yes! 💖
                </motion.button>
              )}
            </div>

            {dodges > 0 && !surrendered && (
              <motion.p
                className="lead"
                style={{ marginTop: 18, fontSize: 14 }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                (psst… the “No” button is a little shy today 😋)
              </motion.p>
            )}
          </motion.div>
        ) : (
          <Confirmed key="yay" date={DATES[chosen]} hero={RESTO_HERO} thumbs={RESTO_THUMBS} />
        )}
      </AnimatePresence>
    </div>
  )
}

function Confirmed({
  date,
  hero,
  thumbs,
}: {
  date: { day: string; mon: string }
  hero: string
  thumbs: string[]
}) {
  return (
    <>
      <Celebration duration={10000} />
      <motion.div
        className="glass confirm-card"
        initial={{ opacity: 0, y: 40, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      >
        <motion.div
          className="eyebrow"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          🎉 It's a date! 🎉
        </motion.div>

        <h1 className="title" style={{ marginTop: 8 }}>
          Congratulations,
          <br /> beautiful! 💖
        </h1>

        <p className="lead" style={{ marginTop: 12 }}>
          The most beautiful couple in Lagos is officially going on a date! 💑✨ And our little
          princess <b style={{ color: 'var(--deep)' }}>Emma</b> 👑 is coming too — she's going to
          have the best day ever with her Mum and Dad. 🥰
        </p>

        <img className="resto-img" src={hero} alt="Cactus Restaurant" />
        <div className="resto-thumbs">
          {thumbs.map((t) => (
            <img key={t} src={t} alt="Cactus Restaurant ambiance" loading="lazy" />
          ))}
        </div>

        <div style={{ marginTop: 18 }}>
          <p className="names">🌵 Cactus Restaurant</p>
          <span className="location">📍 Victoria Island, Lagos</span>
        </div>

        <p className="script" style={{ fontSize: 30, marginTop: 18 }}>
          {date.day} of {date.mon} 💕
        </p>

        <p className="lead" style={{ marginTop: 6, fontSize: 15 }}>
          A table for my queen, our little angel, and me. I can't wait. 🌹
        </p>

        <div className="scroll-hint">
          <span>keep scrolling for something special</span>
          <span style={{ fontSize: 18 }}>💝</span>
        </div>
      </motion.div>
    </>
  )
}
