import { useEffect, useState } from 'react'
import { getTicket } from '../utils/tickets'
import { adultTickets, padNumber, whatsappLink } from '../utils/utilsInvite'
import { Butterfly, Flowers, Icon } from './Ornaments'
import s from '../styles/Invite.module.css'

const messages = {
  general: 'Escríbenos para consultar cuántos lugares tienes reservados.',
  invalid: 'No pudimos validar tu pase. Revisa que el enlace esté completo o escríbenos.',
  error: 'No pudimos consultar tus boletos. Escríbenos para revisar tu pase.',
  cancelled: 'Este pase ya no está vigente. Escríbenos para revisarlo.',
  waiting: 'Consultando tus boletos…',
}

// Las mariposas siguen dos trazos que se encuentran en un corazón.
function ButterflyPair() {
  return (
    <div className={s.pair} aria-hidden="true">
      <svg viewBox="0 0 320 124" fill="none" strokeLinecap="round">
        <path className={s.trail} d="M10 95C41 59 99 75 91 96C83 119 25 90 82 51M310 95C279 59 221 75 229 96C237 119 295 90 238 51"/>
        <path className={s.trail} d="M109 57Q129 96 160 94Q191 96 211 57"/>
        <path d="M160 101C120 74 153 59 160 77C168 59 200 74 160 101Z" fill="#f9cfdf" stroke="#d986a5" strokeWidth="1.4"/>
        {[[43,48],[157,29],[274,34],[119,104],[202,104]].map(([x,y],i) =>
          <path key={x} className={s.glimmer} transform={'translate('+x+' '+y+')'} fill={i%2 ? '#b7aeb7' : '#e793b1'}
            d="M0-7Q1-1 6 0Q1 1 0 7Q-1 1-6 0Q-1-1 0-7Z"/>)}
      </svg>
      <Butterfly className={s.pairFirst}/>
      <Butterfly className={s.pairSecond}/>
    </div>
  )
}

export default function AttendanceSection({ info }) {
  const [ticket, setTicket] = useState({ status: 'waiting' })
  useEffect(() => {
    let active = true
    getTicket(window.location.href, info.attendance.changes).then(value => {
      if (active) setTicket(value)
    })
    return () => { active = false }
  }, [info.attendance.changes])

  const valid = ticket.status === 'valid'
  const confirm = valid || ticket.status === 'general'
  return (
    <section className={s.attendance} aria-labelledby="rsvp-title">
      <div className={s.rsvpCard}>
        <div className={s.rsvpTitle} data-reveal="bloom">
          <ButterflyPair/>
          <h2 id="rsvp-title" className={s.scriptTitle}>{confirm ? 'Confirma tu asistencia' : 'Tu invitación'}</h2>
        </div>
        <div className={s.rsvpBody} data-reveal="lift">
          <div className={s.ticket} aria-live="polite">
            <Icon name="ticket" size={28}/>
            {valid ? <>
              <p className={s.smallCaps}>Hemos reservado para ti</p>
              <strong>{padNumber(ticket.count)}</strong>
              <p className={s.ticketLabel}>{adultTickets(ticket.count)}</p>
            </> : <>
              <p className={s.ticketLabel}>Boletos para adultos</p>
              <p className={s.ticketText}>{messages[ticket.status]}</p>
            </>}
          </div>
          {ticket.status !== 'waiting' && (
            <a className={s.action} target="_blank" rel="noopener noreferrer" href={whatsappLink(info, ticket)}>
              <Icon name="whatsapp" size={22}/>
              {confirm ? 'Confirmar por WhatsApp' : 'Consultar por WhatsApp'}
            </a>
          )}
        </div>
      </div>
      <footer className={s.footer} data-reveal="bloom">
        <Butterfly className={s.farewellButterfly}/>
        <p>¡Te esperamos!</p>
        <p className={s.sign}>{info.names.join(' y ')}</p>
        <Flowers className={s.endLeft}/>
        <Flowers className={s.endRight}/>
      </footer>
    </section>
  )
}
