import { asset } from '../utils/utilsInvite'
import { Butterfly, Flowers, Garland, Icon, Jewel, Pearls, Sparkles, Tiara } from './Ornaments'
import s from '../styles/Invite.module.css'

export default function HeroSection({ info, date, onOpen, opened }) {
  return (
    <section className={s.intro} id="portada" aria-label="Portada">
      <div className={s.cover}>
        <Pearls count={22}/>
        <Flowers className={s.topFlowers}/>
        <Flowers className={s.bottomFlowers}/>
        <div className={s.titleBlock}>
          <div className={s.emblem} aria-label={info.eventType}>
            <Tiara className={s.crown}/>
            <p className={s.overline}>Nuestros</p>
            <p className={s.xv}>XV <span>Años</span></p>
          </div>
          <h1 className={s.names}>
            <span>{info.names[0]}</span>{' '}
            <span className={s.and}>y</span>{' '}
            <span>{info.names[1]}</span>
          </h1>
        </div>
        <div className={s.scene}>
          <div className={s.arch} data-depth="26"><Sparkles/></div>
          <Garland className={s.garland}/>
          <img className={s.sisters} width="1610" height="977" src={asset('images/hermanas.webp')} fetchPriority="high"
            alt="Dos hermanas tomadas de la mano con sus vestidos de quince años."/>
          <Butterfly className={s.flyLeft}/>
          <Butterfly className={s.flyRight}/>
          <Butterfly className={s.flySmall} silver/>
        </div>
        <div className={s.coverEnd}>
          <time className={s.date} dateTime={info.date.iso} aria-label={date.full}>
            <span>{date.weekday}</span>
            <b>{date.day}</b>
            <span>{date.month}</span>
            <em><Jewel/>{date.year}<Jewel/></em>
          </time>
          <button type="button" className={s.action} onClick={onOpen} aria-controls="invitacion">
            <Icon name={opened ? 'down' : 'letter'} size={23}/>
            {opened ? 'Ver invitación' : 'Abrir invitación'}
          </button>
        </div>
      </div>
    </section>
  )
}
