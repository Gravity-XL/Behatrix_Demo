
import './Home.css'
import Cube from '../../components/cube/Cube'
import FloatingWords from '../../components/floating-words/FloatingWords'
import ApproachSection from '../../components/ApproachSection/ApproachSection'

// PAGINA HOME

function Home() {
  return (
    <>
      {/* ===== PRIMA SEZIONE: HERO ===== */}
      <section className="hero-content">

        {/* PARTE SINISTRA: TESTI */}
        <div className="hero-text">
          <span className="eyebrow">
            INTELLIGENCE · TECHNOLOGY · INNOVATION
          </span>

          <h1>
            Innovazione che
            <br />
            genera <span>valore.</span>
          </h1>

          <p>
            Trasformiamo idee e tecnologie in soluzioni digitali
            intelligenti, progettate per accompagnare le aziende
            verso nuove opportunità.
          </p>

          <div className="info-panel">
            <span className="info-icon">✦</span>
            <div>
              <strong>Technology meets intelligence</strong>
              <p>Un nuovo modo di immaginare il futuro digitale.</p>
            </div>
          </div>
        </div>

        {/* PARTE DESTRA: CUBO */}
        <div className="hero-visual">
          <FloatingWords />
          <Cube />
        </div>

      </section>

      {/* ===== SECONDA SEZIONE: APPROCCIO ===== */}
      <ApproachSection />
    </>
  )
}

export default Home
