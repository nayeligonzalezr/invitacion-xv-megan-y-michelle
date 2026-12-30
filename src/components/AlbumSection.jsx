import { useEffect, useRef, useState } from 'react'
import { Icon, Flourish, Pearls } from './Ornaments'
import { asset, padNumber } from '../utils/utilsInvite'
import s from '../styles/Invite.module.css'

const photoPath = photo => asset('images/fotos/' + photo.file)

export default function AlbumSection({ photos }) {
  const [current, setCurrent] = useState(0)
  const [open, setOpen] = useState(false)
  const modal = useRef(null)
  const start = useRef(null)
  const photo = photos[current]

  useEffect(() => {
    if (!open) return
    const dialog = modal.current
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    dialog.showModal()
    return () => {
      document.body.style.overflow = previous
      dialog.close()
    }
  }, [open])

  function move(step) {
    setCurrent(i => (i + step + photos.length) % photos.length)
  }

  function handleKeys(event) {
    if (event.key === 'ArrowRight') move(1)
    if (event.key === 'ArrowLeft') move(-1)
  }

  function onSwipeEnd(event) {
    const origin = start.current
    start.current = null
    if (!origin || event.changedTouches.length !== 1) return
    const dx = event.changedTouches[0].clientX - origin.clientX
    const dy = event.changedTouches[0].clientY - origin.clientY
    if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.4) move(dx < 0 ? 1 : -1)
  }

  return (
    <section className={s.album} aria-labelledby="album-title">
      <Pearls count={40}/>
      <div data-reveal="lift">
        <p className={s.smallCaps}>Nuestro álbum</p>
        <h2 id="album-title" className={s.scriptTitle}>Crecimos juntas</h2>
      </div>
      <div className={s.gallery}>
        {photos.map((item, i) => (
          <div key={item.file} data-reveal={i % 2 ? 'right' : 'left'} style={{ '--lag': (i%2)*100 + 'ms' }}>
            <button className={s.print} aria-haspopup="dialog" aria-label={'Ampliar foto ' + (i + 1) + '. ' + item.caption}
              type="button" onClick={() => { setCurrent(i); setOpen(true) }}>
              <span className={s.picture}>
                <img loading="lazy" decoding="async" alt="" src={photoPath(item)}
                  style={{ objectPosition: item.position || '50% 50%' }}/>
                <span className={s.expand}><Icon name="expand" size={14}/></span>
              </span>
              <span className={s.caption}>{item.caption}</span>
            </button>
          </div>
        ))}
      </div>
      <Flourish/>
      <dialog ref={modal} className={s.viewer} aria-label="Álbum de Megan y Michelle" onKeyDown={handleKeys}
        onCancel={event => {event.preventDefault(); setOpen(false)}}
        onClick={event => { if (event.target === modal.current) setOpen(false) }}>
        {open && <div className={s.viewBody}>
          <button type="button" aria-label="Cerrar álbum" className={s.close} onClick={() => setOpen(false)}><Icon name="close"/></button>
          <img key={current} alt={photo.caption} src={photoPath(photo)} draggable="false"
            onTouchStart={e => { start.current = e.touches.length === 1 ? e.touches[0] : null }}
            onTouchCancel={() => { start.current = null }}
            onTouchEnd={onSwipeEnd}/>
          <div className={s.viewerBar}>
            <button type="button" aria-label="Foto anterior" onClick={() => move(-1)}><Icon name="left"/></button>
            <p aria-live="polite">{photo.caption}<small>{padNumber(current + 1)} / {padNumber(photos.length)}</small></p>
            <button type="button" aria-label="Foto siguiente" onClick={() => move(1)}><Icon name="right"/></button>
          </div>
        </div>}
      </dialog>
    </section>
  )
}
