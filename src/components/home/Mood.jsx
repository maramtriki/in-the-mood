import Reveal from '../Reveal.jsx'

const MOOD = [['lunettes', 'Sunny mood'], ['plateau', 'À partager'], ['plage', 'Plage & glaces'], ['boules', 'Boule après boule'], ['cornets', 'Entre copines'], ['tennis', 'Jeu, set, glace'], ['comptoir', 'Au comptoir'], ['tombe', 'Oups, trop tard']]

export default function Mood() {
  return (
    <section className="sec"><Reveal><span className="script">Mood board</span><h2>Ton humeur, version glace</h2></Reveal>
      <div className="board">{MOOD.map(([s, t], i) => (
        <Reveal as="figure" key={s} className={'b' + i} delay={(i % 4) * .08}><img src={`/images/mood/${s}.webp`} alt={t} loading="lazy" /><figcaption>{t}</figcaption></Reveal>))}</div>
    </section>
  )
}
