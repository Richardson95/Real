import { useEffect, useRef, useState } from 'react'

// The song Tinuade should listen to 🎶
// https://music.youtube.com/watch?v=rri790yZ84s
const VIDEO_ID = 'rri790yZ84s'

/**
 * A gentle, always-available music player. We embed a (visually hidden)
 * YouTube iframe and drive it with the IFrame postMessage API so we can
 * offer a floating play / pause heart-button.
 *
 * `playSignal` — bump this number (e.g. when she clicks "Yes") to start
 * playback on a real user gesture so the browser allows audio.
 */
export default function MusicPlayer({ playSignal }: { playSignal: number }) {
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const [playing, setPlaying] = useState(false)
  const [ready, setReady] = useState(false)

  const command = (func: 'playVideo' | 'pauseVideo') => {
    iframeRef.current?.contentWindow?.postMessage(
      JSON.stringify({ event: 'command', func, args: [] }),
      '*',
    )
  }

  // start playing whenever the signal changes (after a user gesture)
  useEffect(() => {
    if (playSignal > 0) {
      command('playVideo')
      setPlaying(true)
    }
  }, [playSignal])

  // YouTube fires "onReady" via postMessage; we just note that the API is up
  useEffect(() => {
    const onMsg = (e: MessageEvent) => {
      if (typeof e.data !== 'string') return
      if (e.data.includes('onReady')) setReady(true)
    }
    window.addEventListener('message', onMsg)
    return () => window.removeEventListener('message', onMsg)
  }, [])

  const toggle = () => {
    if (playing) {
      command('pauseVideo')
      setPlaying(false)
    } else {
      command('playVideo')
      setPlaying(true)
    }
  }

  const src =
    `https://www.youtube.com/embed/${VIDEO_ID}` +
    `?enablejsapi=1&autoplay=0&loop=1&playlist=${VIDEO_ID}` +
    `&controls=0&modestbranding=1&playsinline=1&rel=0`

  return (
    <>
      <iframe
        ref={iframeRef}
        className="yt-hidden"
        src={src}
        title="Our song"
        allow="autoplay; encrypted-media"
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        onLoad={() => void ready}
      />
      <button
        className={`music-btn ${playing ? '' : 'paused'}`}
        onClick={toggle}
        aria-label={playing ? 'Pause our song' : 'Play our song'}
        title={playing ? 'Pause our song' : 'Play our song'}
      >
        <span className="ring" />
        {playing ? '⏸️' : '🎵'}
      </button>
      <div className="music-label">{playing ? '🎶 Our song is playing…' : '🎵 Tap to play our song'}</div>
    </>
  )
}
