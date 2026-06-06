import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { captions, photos } from '../data/photos'

const REASONS = [
  { ico: '😍', t: 'Your smile', d: 'It lights up every room and every one of my days.' },
  { ico: '🤝', t: 'Your heart', d: 'So kind, so warm — the safest place I know.' },
  { ico: '👑', t: 'Our Emma', d: 'The beautiful little world we made together.' },
  { ico: '🌹', t: 'Your beauty', d: 'Inside and out, you take my breath away.' },
  { ico: '🏡', t: 'Our home', d: 'Wherever you and Emma are, that is home.' },
  { ico: '♾️', t: 'Forever', d: 'I choose you, today and all my tomorrows.' },
]

function Marquee({ items, reverse, dur }: { items: number[]; reverse?: boolean; dur: number }) {
  // duplicate the list so the loop is seamless
  const loop = [...items, ...items]
  return (
    <div className={`marquee ${reverse ? 'reverse' : ''}`}>
      <div className="marquee-track" style={{ ['--dur' as string]: `${dur}s` }}>
        {loop.map((idx, i) => (
          <figure className="poladroid" key={`${idx}-${i}`}>
            <img src={photos[idx]} alt="us together" loading="lazy" />
            <figcaption className="cap">{captions[idx]}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  )
}

function HeroPhoto() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % photos.length), 3200)
    return () => clearInterval(t)
  }, [])
  return (
    <motion.div
      className="hero-photo"
      initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
      whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <AnimatePresence mode="popLayout">
        <motion.img
          key={i}
          src={photos[i]}
          alt="my loves"
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 1 }}
        />
      </AnimatePresence>
    </motion.div>
  )
}

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.7 },
}

export default function LoveLetter() {
  const half = Math.ceil(photos.length / 2)
  const first = Array.from({ length: half }, (_, i) => i)
  const second = Array.from({ length: photos.length - half }, (_, i) => i + half)

  return (
    <div className="letter-wrap">
      <motion.div className="section-heading" {...fadeUp}>
        <span className="eyebrow">💖 From my heart to yours 💖</span>
        <h2 className="title">I Love You, Tinuade</h2>
        <div className="divider-hearts">❤️ 🌹 ❤️ 🌹 ❤️</div>
      </motion.div>

      <HeroPhoto />

      <motion.div className="glass letter-card" {...fadeUp}>
        <p className="big-line">My beautiful Tinuade,</p>
        <p>
          From the moment you walked into my life, everything became brighter and so much more
          beautiful. 🌸 You are my best friend, my peace, and the most gorgeous woman I have
          ever known.
        </p>
        <p>
          I love the way you love. I love your laugh, your patience, your strength, and the gentle
          way you make our house feel like a home. 💕 With you, even ordinary days feel like a
          celebration.
        </p>
        <p>
          And then there's our <b style={{ color: 'var(--deep)' }}>Emma</b> 👑 — our greatest joy,
          our little miracle. Watching you be her mum is the most beautiful thing in the world. I
          love you both more than words could ever hold. 🥰
        </p>
        <p className="big-line" style={{ fontSize: 'clamp(22px,5vw,32px)' }}>
          You and Emma are my whole heart. 💞
        </p>
        <p className="signature">— Forever yours, with all my love 💍</p>
      </motion.div>

      <motion.div className="section-heading" {...fadeUp}>
        <span className="eyebrow">📸 our beautiful memories 📸</span>
        <h2 className="title" style={{ fontSize: 'clamp(26px,6vw,46px)' }}>
          Us, always 💑
        </h2>
      </motion.div>

      <Marquee items={first} dur={42} />
      <Marquee items={second} reverse dur={48} />

      <motion.div className="reasons" {...fadeUp}>
        {REASONS.map((r) => (
          <motion.div
            className="reason"
            key={r.t}
            whileHover={{ y: -6, scale: 1.03 }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            <span className="ico">{r.ico}</span>
            <b>{r.t}</b>
            <span>{r.d}</span>
          </motion.div>
        ))}
      </motion.div>

      <motion.div className="glass emma-card" {...fadeUp}>
        <div className="emoji-big">👨‍👩‍👧💕</div>
        <h2 className="script" style={{ fontSize: 'clamp(26px,6vw,40px)', marginTop: 6 }}>
          And a special day for Emma too 🎈
        </h2>
        <p className="lead" style={{ marginTop: 10 }}>
          Our sweet Emma is going to have the most wonderful day with her Mum and Dad — giggles,
          ice cream, and all the love in the world. 🍦🌈 Because the three of us together? That's my
          favourite place to be. 🏡✨
        </p>
      </motion.div>

      <motion.div className="section-heading" {...fadeUp} style={{ marginTop: 10 }}>
        <div className="divider-hearts">💖 💐 💖 💐 💖</div>
        <h2 className="title">Tinuade &amp; Emma 💕</h2>
        <p className="lead">my beginning, my forever, my everything.</p>
      </motion.div>
    </div>
  )
}
