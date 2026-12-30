import { useEffect, useState } from 'react'
import { getCountdown } from '../utils/utilsInvite'
import s from '../styles/Invite.module.css'

export default function Countdown({ date }) {
  const [timer, setTimer] = useState(() => getCountdown(date.iso))
  useEffect(() => {
    if (timer.finished) return
    const tick = () => setTimer(getCountdown(date.iso))
    const interval = setInterval(tick, 1000)
    document.addEventListener('visibilitychange', tick)
    return () => {
      clearInterval(interval)
      document.removeEventListener('visibilitychange', tick)
    }
  }, [date.iso, timer.finished])

  return (
    <section className={s.countdown} aria-labelledby="count-title" data-reveal="lift">
      <h2 id="count-title" className={s.scriptTitle}>{timer.finished ? '¡Llegó el gran día!' : 'Solo faltan'}</h2>
      {!timer.finished && (
        <div className={s.units} role="timer" aria-label="Tiempo para nuestros XV años">
          {timer.parts.map(([n, label]) => <div key={label}><strong key={n}>{n}</strong><span>{label}</span></div>)}
        </div>
      )}
    </section>
  )
}
