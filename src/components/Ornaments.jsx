import { asset } from '../utils/utilsInvite'
import s from '../styles/Invite.module.css'

const icons = {
  music: <><path d="M9 17V5l12-2v12M9 9l12-2"/><ellipse cx="6" cy="17.75" rx="3" ry="2.4"/><ellipse cx="18" cy="15.75" rx="3" ry="2.4"/></>,
  play: <path d="M6 4 20 12 6 20Z" fill="currentColor"/>,
  pause: <path d="M7 5v14M17 5v14" strokeWidth="4"/>,
  letter: <><rect x="1.7" y="4.8" width="20.6" height="14.5" rx="2"/><path d="m2 6 10 7 10-7M3 18l6-6.5m12 6.5-6-6.5"/><path d="M12 15.6C10.5 14.4 7 12.4 9.1 10.4c1.2-1 2.3-.4 2.9.5.7-.9 1.8-1.5 2.9-.5 2.1 2-1.4 4-2.9 5.2Z" fill="currentColor" strokeWidth=".65"/></>,
  map: <><path d="M19.5 9.5c0 5-7.5 12-7.5 12s-7.5-7-7.5-12a7.5 7.5 0 1 1 15 0Z"/><circle cx="12" cy="9.5" r="2.6"/></>,
  clock: <><circle cx="12" cy="12" r="9.5"/><path d="M12 6.5v6l4 2.4"/></>,
  calendar: <><rect x="3" y="4.7" width="18" height="16.2" rx="2"/><path d="M7.5 2.5V7m9-4.5V7M3 10h18M8 14h.1m4 0h.1m4 0h.1M8 17h.1m4 0h.1"/></>,
  whatsapp: <><path d="m3 21 1.4-4.6a9.5 9.5 0 1 1 3.4 3.4Z"/><path fill="currentColor" stroke="none" d="M7.9 7c.3-.3.7-.4 1.2-.3.3.1.4.3.5.6l1 2.2c.1.4-.1.7-.7 1.4-.3.3-.3.5-.1.8.8 1.4 1.9 2.3 3.3 2.9.3.1.5.2.8-.1l1-1.3c.2-.2.5-.3.8-.1l2.1 1c.3.2.3.4.3.7 0 1.4-1.3 2.6-2.8 2.6-2.4 0-5.4-2-7.1-4.3C6.7 11 6.2 8.7 7.9 7Z"/></>,
  left: <path d="m15 5-7 7 7 7"/>,
  right: <path d="m9 5 7 7-7 7"/>,
  close: <path d="m5 5 14 14M19 5 5 19"/>,
  expand: <path d="M14 4h6v6m0-6-7 7m-3 9H4v-6m0 6 7-7"/>,
  ticket: <><path d="M3 5h18v4a3 3 0 1 0 0 6v4H3v-4a3 3 0 1 0 0-6Z"/><path d="M15 6v2m0 3v2m0 3v2"/></>,
  down: <path d="m5 9 7 7 7-7"/>,
}

export function Icon({ name, size = 22 }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round">{icons[name]}</svg>
}

export function Tiara({ className }) {
  return (
    <svg className={className} viewBox="0 0 126 57" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 52Q63 44 104 52M20 48Q63 39 106 48"/>
      {[0, 1].map(side => (
        <g key={side} transform={side ? 'translate(126) scale(-1 1)' : undefined}>
          <path d="M63 8C61 18 53 20 53 30c0 5 4 9 10 12M53 28C49 29 42 19 39 13c-1 14-9 24 9 30M40 27c-11 6-19 0-30-5l10 23"/>
          <path d="M59 40c-9 3-18-3-17-9 1-8 11-3 7 1-2 2-4-1-2-2M38 42c-10 3-18-3-16-8 2-6 10 0 6 3-2 1-3-1-2-2M33 30c-3 6 2 11 6 12M16 36q-2-10-8-13M51 23q-2-8-9-9m-8 12-9-6"/>
          <circle cx="39" cy="10" r="2.3" fill="#f9cfe0"/><circle cx="7" cy="20" r="2.2" fill="#f9cfe0"/>
          <circle cx="23" cy="18" r="1.3"/><path d="M51 14v-5m-2 2.5h4"/>
          {[24,33,42,51,59].map(x => <circle key={x} cx={x} cy={45.4+(63-x)**2/480} r="1.3" fill="#fff8fc" strokeWidth=".9"/>)}
        </g>
      ))}
      <path d="m63 1.2 2.4 3.2L63 8l-2.4-3.6zM63 17c0 3-10 12 0 19 10-7 0-16 0-19Z" fill="#f5bdd2"/>
    </svg>
  )
}

// Cada mariposa mueve las dos alas alrededor del cuerpo y sigue su propia trayectoria.
export function Butterfly({ className = '', silver = false }) {
  const rim = silver ? '#86828a' : '#be728f'
  const hue = silver ? '#bab8bf' : '#f09abb'
  return (
    <span className={`${s.butterfly} ${className}`} aria-hidden="true">
      <svg viewBox="0 0 100 80" fill="none">
        {[0,1].map(side => (
          <g key={side} transform={side ? 'translate(100 0) scale(-1 1)' : undefined}>
            <g className={s.wing} stroke={rim} strokeWidth=".7">
              <path fill={silver ? '#eae7eb' : '#f8c8d9'} d="M49 42C45 57 37 70 33 71c-6 0-6-5-10-4-7 0-6-5-10-7-2-7 1-14 11-17Z"/>
              <path d="M48 44 18 56m30-12L23 63m24-19L32 66M48 44q-10 20-16 22-6-2-10-2-6-5-6-10" strokeWidth=".48"/>
              <path fill={hue} d="M48.8 45C48 25 17 7 6 7 1 7 3 16 5 26c1 6 5 7 6 12 2 10 21 12 37.8 7Z"/>
              <path d="M48 45C42 37 25 34 8 13m40 32C40 29 29 20 8 13c1 15 9 21 16 22 6 0 13 1 24 10ZM12 24 22 26m-8 7 9-5m-6 12 13-5m-5 10 9-9m2 10 3-7M33 28l-5-5" strokeWidth=".55"/>
              <path d="M10 12Q28 18 35 26M10 20q12 15 32 21M23 40l6-3M28 57l14-9" stroke="#fff6fc" strokeWidth="1.3"/>
              {[[7,13],[9,21],[12,29],[15,35],[19,42],[25,45],[30,46],[17,57],[22,62],[32,67]].map(([x,y]) =>
                <circle key={x} cx={x} cy={y} r="1.18" fill="white" strokeWidth=".35"/>)}
            </g>
          </g>
        ))}
        <path d="M50 39Q48 17 40 17m10 22q2-22 10-22" stroke="#797079" strokeWidth=".85"/>
        <ellipse cx="50" cy="46" rx="1.65" ry="11" fill="#797079"/>
        <circle cx="50" cy="34" r="2" fill="#797079"/>
      </svg>
    </span>
  )
}

export function Flourish() {
  return (
    <div className={s.flourish} aria-hidden="true">
      <i/><Butterfly/><i/>
    </div>
  )
}

export function Flowers({ className }) {
  return <img className={className} src={asset('images/peonias.webp')} width="1254" height="1254" alt="" draggable="false" />
}

export function Sparkles() {
  return <div className={s.sparkles} aria-hidden="true">
    {Array.from({length: 28}, (_, i) => (
      <i key={i} style={{
        left: ((i * 37 + 14) % 99) + '%',
        top: ((i * 53 + 7) % 98) + '%',
        animationDelay: -(i % 9) * .47 + 's',
        width: ((i % 4 === 0 ? 7 : 3) + i % 5) + 'px',
      }}/>
    ))}
  </div>
}

// Pequeños círculos perlados. Se colocan en los márgenes para dejar el texto libre.
export function Pearls({ count = 28, className = '' }) {
  return <div aria-hidden="true" className={s.pearls + ' ' + className}>
    {Array.from({length:count}, (_, i) => {
      const inset = 1 + ((i * 7.3) % 14)
      return <i key={i} style={{
        left: (i % 2 ? inset : 100 - inset) + '%',
        top: (i * 37.3 + 5) % 99 + '%',
        width: ((i * 11) % 7 + 3) + 'px',
        animationDelay: -(i % 9) * 1.3 + 's',
        animationDuration: (7 + (i % 5)) + 's',
      }}/>
    })}
  </div>
}

export function Jewel() {
  return <span className={s.jewel} aria-hidden="true"><i/><i/><i/><i/><i/></span>
}

// Ramas en espejo con hojas de plata y pequeñas flores.
export function Garland({ className }) {
  return <svg aria-hidden="true" viewBox="0 0 380 280" fill="none" className={className}>
    {[0,1].map(side => (
      <g key={side} transform={side ? 'translate(380) scale(-1 1)' : undefined}>
        <path d="M111 252C8 185 12 61 116 15M50 184C15 148 8 116 15 77M46 92Q48 42 77 27M34 133Q31 113 56 86" stroke="#b9adb5" strokeLinecap="round" strokeWidth="1.3"/>
        {[[15,83,-14],[15,93,42],[16,102,-33],[19,121,31],[27,142,-37],[31,160,-47],[35,128,58],[38,104,-31],[48,83,48],[50,65,-8],[60,47,-5],[72,51,62],[86,34,7],[94,28,85],[107,21,33]].map(([x,y,angle],i) =>
          <g key={i} transform={'translate('+x+' '+y+') rotate('+angle+') scale('+(i%3===1 ? .75 : 1)+')'}>
            <path fill={i%3===2 ? '#f5bcd1' : '#ccc6cc'} d="M0 0C-9-12 0-15 1-23Q8-11 0 0"/>
            <path d="M0-1 1-17" stroke="#fffafa" strokeWidth=".8"/>
          </g>)}
        {[[71,31],[32,116],[118,14]].map(([x,y],i) => <g key={x} transform={'translate('+x+' '+y+') scale('+(i===1 ? 1.2 : .86)+')'}>
          {[0,72,144,216,288].map((deg, k) => <ellipse key={deg} transform={'rotate('+deg+')'} cy="-6" rx="4.5" ry="7" fill={k%2?'#f5b7cf':'#f9d1e0'}/>)}
          <circle r="3.2" fill="#fff9fd"/>
        </g>)}
        {[[71,17],[98,13],[57,32],[15,57],[60,80],[8,141],[27,89],[9,97]].map(([x,y],i) =>
          <circle key={x} cx={x} cy={y} r={i%2 ? 2.6:1.7} fill={i%3===2?'#b4aeb6':'#ed9cbc'}/>)}
      </g>
    ))}
  </svg>
}
