import { useCol } from '../../context/store.jsx'
import Icon from '../Icon.jsx'
import Reveal from '../Reveal.jsx'

export default function Contact() {
  const [s] = useCol('settings')
  return (
    <section className="sec contact" id="contact"><Reveal><span className="script">Location</span><h2>Viens nous voir</h2></Reveal>
      <Reveal className="cbox">
        <div><p className="crow"><Icon n="pin" />{s.adresse}</p><p className="crow"><Icon n="clock" />{s.horaires}</p><p className="crow"><Icon n="phone" />{s.telephone}</p><p className="crow"><Icon n="camera" />{s.instagram}</p>
          {s.adresse && <a className="btn" target="_blank" rel="noreferrer" href={'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(s.adresse)}>Itinéraire</a>}</div>
        <img src="/images/mood/comptoir.webp" alt="Comptoir de glaces" loading="lazy" />
      </Reveal>
    </section>
  )
}
