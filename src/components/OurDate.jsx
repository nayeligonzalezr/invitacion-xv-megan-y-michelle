import { asset, calendarDays } from '../utils/utilsInvite'
import Countdown from './Countdown'
import s from '../styles/Invite.module.css'

export default function OurDate({ info, date }) {
  return <section className={s.dateScene} aria-label="La fecha de nuestra fiesta">
    <img className={s.tulle} data-depth="62" src={asset('images/tul.webp')} alt="" width="1122" height="1402"/>
    <Countdown date={info.date}/>
    <div className={s.calendar} data-reveal="bloom">
      <h2 aria-label={date.full}>{date.month} <span>{date.year}</span></h2>
      <div className={s.month} aria-hidden="true">
        {['D','L','M','M','J','V','S'].map((name, index) => <b key={index}>{name}</b>)}
        {calendarDays(date).map((day,i) => <span key={i}>
          {day === Number(date.day) && <svg viewBox="0 0 50 47" aria-hidden="true">
            <path d="M24 45C16 36 0 26 1 15S13-3 25 8C36-3 50 4 49 16S33 37 24 45Z" fill="currentColor"/>
          </svg>}
          {day}
        </span>)}
      </div>
    </div>
  </section>
}
