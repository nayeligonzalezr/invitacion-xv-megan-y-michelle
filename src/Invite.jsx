import { useEffect, useRef, useState } from 'react'
import { invitationInfo as info } from './config/info'
import { asset, localDate } from './utils/utilsInvite'
import HeroSection from './components/HeroSection'
import OurDate from './components/OurDate'
import FamilySection from './components/FamilySection'
import AlbumSection from './components/AlbumSection'
import WhereWhenSection from './components/WhereWhenSection'
import AttendanceSection from './components/AttendanceSection'
import { Butterfly, Icon, Pearls } from './components/Ornaments'
import styles from './styles/Invite.module.css'

const date = localDate(info.date)

export default function Invite() {
  const [opened, setOpened] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [flight, setFlight] = useState(false)
  const [compact, setCompact] = useState(false)
  const [error, setError] = useState(false)
  const audio = useRef(null)
  const manuallyControlled = useRef(false)
  const details = useRef(null)

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const observeCover = new IntersectionObserver(([entry]) => {
      setCompact(entry.intersectionRatio < .45)
    }, { threshold: .45 })
    observeCover.observe(document.getElementById('portada'))
    const reveal = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add(styles.inView)
          reveal.unobserve(entry.target)
        }
      }
    }, { rootMargin: '0px 0px 1% 0px' })
    const sections = details.current.querySelectorAll('[data-reveal]')
    sections.forEach(section => reveal.observe(section))
    const content = details.current
    content.classList.add(styles.ready)
    // El tul, las ilustraciones y las hojas avanzan a velocidades distintas.
    // Un único cuadro por ciclo de desplazamiento, incluso al deslizar muy rápido.
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const layers = [...document.querySelectorAll('[data-depth]')]
    let frame = 0
    function paint() {
      frame = 0
      if (motion.matches) {
        layers.forEach(layer => layer.style.removeProperty('--offset'))
        return
      }
      const h = window.innerHeight
      const offsets = layers.map(layer => {
        const { top, height } = layer.parentElement.getBoundingClientRect()
        const relative = Math.min(1, Math.max(-1, (h - 2 * top - height) / (h + height)))
        return (relative * Number(layer.dataset.depth)).toFixed(1) + 'px'
      })
      layers.forEach((layer, index) => layer.style.setProperty('--offset', offsets[index]))
    }
    function schedule() {
      if (frame === 0) frame = requestAnimationFrame(paint)
    }
    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    motion.addEventListener?.('change', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      motion.removeEventListener?.('change', schedule)
      cancelAnimationFrame(frame)
      observeCover.disconnect()
      reveal.disconnect()
      content.classList.remove(styles.ready)
    }
  }, [])

  async function playMusic() {
    setError(false)
    try {
      await audio.current.play()
    } catch (reason) {
      if (reason.name !== 'AbortError') setError(true)
    }
  }

  function toggleMusic() {
    manuallyControlled.current = true
    if (audio.current.paused) playMusic()
    else audio.current.pause()
  }

  function openInvitation() {
    // Inicia el audio en el mismo gesto, también en móviles.
    if (!opened && !manuallyControlled.current) playMusic()
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) setFlight(true)
    setOpened(true)
    details.current.focus({ preventScroll: true })
    details.current.scrollIntoView({ block: 'start' })
  }

  return (
    <main className={styles.page}>
      <Pearls count={48} className={styles.ambient}/>
      <audio ref={audio} src={asset(info.music)} loop preload="metadata"
        onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)}
        onError={() => setError(true)} />
      <div className={styles.musicDock} data-compact={compact}>
        <button type="button" className={styles.music} aria-pressed={playing}
          aria-label={playing ? 'Pausar música' : 'Reproducir música'} onClick={toggleMusic}>
          <Icon name="music" size={17}/>
          {playing && <i className={styles.pauseOnly}><Icon name="pause" size={15}/></i>}
          <span>{playing ? 'Pausar' : 'Música'}</span>
          <Icon name={playing ? 'pause' : 'play'} size={12}/>
        </button>
        {error && <small role="status">Toca Música para reintentar.</small>}
      </div>
      {flight && <div aria-hidden="true" className={styles.flight}
        onAnimationEnd={e => { if (e.target === e.currentTarget) setFlight(false) }}>
        <Butterfly/><Butterfly silver/>
      </div>}
      <HeroSection info={info} date={date} onOpen={openInvitation} opened={opened}/>
      <div ref={details} className={styles.details} id="invitacion" tabIndex={-1}>
        <OurDate info={info} date={date}/>
        <FamilySection info={info}/>
        <WhereWhenSection info={info} date={date}/>
        <AlbumSection photos={info.album}/>
        <AttendanceSection info={info}/>
      </div>
    </main>
  )
}
