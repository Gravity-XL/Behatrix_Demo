import './Home.css'
import Cube from '../../components/cube/Cube'

// PAGINA HOME

function Home() {
  return (
    <section className="hero-content">
      {/* ===== PARTE SINISTRA: TESTI ===== */}
      <div className="hero-text">
        <span className="eyebrow">
          INTELLIGENCE · TECHNOLOGY · INNOVATION
        </span>

        {/* Titolo */}
        <h1>
          Innovazione che
          <br />
          genera <span>valore.</span>
        </h1>

        {/* Sottotitolo */}
        <p>
          Trasformiamo idee e tecnologie in soluzioni digitali
          intelligenti, progettate per accompagnare le aziende
          verso nuove opportunità.
        </p>

        {/* Box informativo con icona e due righe di testo */}
        <div className="info-panel">
          <span className="info-icon">✦</span>
          <div>
            <strong>Technology meets intelligence</strong>
            <p>Un nuovo modo di immaginare il futuro digitale.</p>
          </div>
        </div>
      </div>

      {/* ===== PARTE DESTRA: CUBO ===== */}
      <div className="hero-visual">
        <Cube />
      </div>
    </section>
  )
}

export default Home