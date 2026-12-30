import { Butterfly, Flowers, Jewel, Tiara } from './Ornaments'
import s from '../styles/Invite.module.css'

export default function FamilySection({ info }) {
  return (
    <section className={s.family} aria-label="Nuestra familia">
      <div className={s.phrase} data-reveal="lift">
        <Tiara className={s.tiara}/>
        {info.phrase.map(line => <p key={line}>{line}</p>)}
        <Jewel/>
      </div>
      <div className={s.families}>
        {[info.parents, info.godparents].map((group,i) => (
          <div key={group.title} className={s.group} data-reveal={i ? 'right' : 'left'}>
            <h2 className={s.scriptTitle}>{group.title}</h2>
            {group.names.map(name => <p key={name}>{name}</p>)}
          </div>
        ))}
        <Butterfly className={s.kinButterfly}/>
      </div>
      <Flowers className={s.familySprig}/>
      <Flowers className={s.secondSprig}/>
    </section>
  )
}
