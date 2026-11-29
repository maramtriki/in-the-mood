import { Link } from 'react-router-dom'

export default function Footer() {
  return (
      <footer className="foot"><span className="script">In the mood</span><p>Glaces à composer, livrées dans toute la Tunisie.</p>
        <div><Link to="/glaces">Parfums</Link><Link to="/box">Ma box</Link><Link to="/quiz">Quiz</Link><Link to="/ice-pop">Ice Pop</Link><Link to="/inscription">Créer un compte</Link></div></footer>
  )
}
