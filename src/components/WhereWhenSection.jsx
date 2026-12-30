import { Butterfly, Flowers, Icon } from './Ornaments'
import { asset, mapLink } from '../utils/utilsInvite'
import s from '../styles/Invite.module.css'

function ReceptionDrawing() {
  return (
    <svg viewBox="0 0 180 110" aria-hidden="true" className={s.drawing} stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <g fill="#fffcfd">
        <path d="M16 97V53h148v44M61 97V39Q80 40 90 20q10 20 29 19v58"/>
        <path d="M62 49H12l4 9h46m56-9h50l-4 9h-46" fill="#f9d1e0"/>
        <path d="M14 97h152M8 101h164M55 39Q79 36 90 15q11 21 35 24l-4 5Q102 44 90 25 78 44 59 44Z" fill="#f5bfd3"/>
        <circle cx="90" cy="47" r="5.5" fill="#f9d1e0"/>
        <path d="M72 97V76a18 18 0 0 1 36 0v21"/>
        <path d="M77 97V76a13 13 0 1 1 26 0v21" fill="#f7d5e2"/>
        <path d="M90 63v34M77 77h26M80 68l10 9 10-9M82 81v12m16-12v12"/>
        {[25,46,123,144].map(x => <g key={x} transform={`translate(${x} 0)`}>
          <path d="M0 85V71a6 6 0 0 1 12 0v14Z" fill="#fce3ee"/>
          <path d="M6 65v20m-6-12h12M-2 86h16"/>
        </g>)}
      </g>
      <path d="M90 9V3M43 32h-9m5-5v10m100-9h10m-5-5v10M62 16h-5m2.5-2.5v5M123 12h-5m2.5-2.5v5"/>
      <path d="M90 13C79 5 74 20 90 27c16-7 11-22 0-14Z" fill="#efacc6"/>
      {[0,1].map(side => <g key={side} transform={side ? 'translate(180 0) scale(-1 1)' : undefined}>
        <path d="M14 98Q7 82 13 65m0 30-8-9m8 0 8-11"/>
        <path d="M12 79Q4 67 12 61q7 5 0 18m0 6Q5 81 4 74q8 1 8 11m1 5q2-10 10-11 0 8-10 11M9 93q-5 0-7-7 6 0 7 7" fill="#efc9d9"/>
      </g>)}
    </svg>
  )
}

// El rótulo reúne las dos tarjetas. Los nombres y la indicación siguen siendo texto editable.
function DressCode({ dressCode }) {
  return (
    <section className={s.dress} aria-labelledby="dress-title">
      <div className={s.stationery}>
        <h2 className={s.seal} id="dress-title" data-reveal="bloom">
          <svg viewBox="0 0 220 134" preserveAspectRatio="none" aria-hidden="true">
            <path d="M110 1C122 8 133 6 149 6H172Q196 6 198 28C200 44 219 43 219 67C219 91 200 90 198 106Q196 128 172 128H149C133 128 122 126 110 133C98 126 87 128 71 128H48Q24 128 22 106C20 90 1 91 1 67C1 43 20 44 22 28Q24 6 48 6H71C87 6 98 8 110 1Z"/>
          </svg>
          <span>Código de</span>{' '}
          <span>vestimenta</span>
        </h2>
        <div className={s.attireNote} data-reveal="left">
          <h3>{dressCode.type}</h3>
          <p>{dressCode.tones}</p>
          <div className={s.swatches} aria-hidden="true"><i/><i/><i/></div>
        </div>
        <div className={s.attireSketch} data-reveal="right">
          <img src={asset('images/vestimenta.webp')} width="900" height="900" alt="Ilustración de un vestido largo y un traje de noche." loading="lazy"/>
        </div>
        <Butterfly className={s.dressFly}/>
        <Flowers className={s.dressFlowers}/>
      </div>
    </section>
  )
}

export default function WhereWhenSection({ info, date }) {
  const { reception, dressCode } = info
  return (
    <div className={s.occasion}>
      <section className={s.reception} aria-label="Recepción">
        <div className={s.venue} data-reveal="lift">
          <ReceptionDrawing/>
          <h2 className={s.scriptTitle}>Recepción</h2>
          <h3>{reception.placeName}</h3>
          <address>{reception.address}</address>
          <div className={s.when}>
            <p><Icon name="calendar" size={19}/>{date.full}</p>
            <p className={s.time}><Icon name="clock" size={21}/>{date.time}</p>
          </div>
          <a target="_blank" rel="noopener noreferrer" className={s.action} href={mapLink(reception)}>
            <Icon name="map" size={21}/>Ver ubicación
          </a>
        </div>
      </section>
      <DressCode dressCode={dressCode}/>
    </div>
  )
}
