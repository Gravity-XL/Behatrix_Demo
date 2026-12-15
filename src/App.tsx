
import './App.css'

function App() {
  return (
    <main className="hero">
      <header className="navbar">
        <div className="brand">
          <span className="brand-symbol">B</span>
          <span>behatrix</span>
        </div>

        <span className="status">
          <span className="status-dot"></span>
          Technology for business
        </span>
      </header>

      <section className="hero-content">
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

        <div className="hero-visual">
          <div className="cube-scene">
            <div className="cube">
              <div className="cube-face front"></div>
              <div className="cube-face back"></div>
              <div className="cube-face right"></div>
              <div className="cube-face left"></div>
              <div className="cube-face top"></div>
              <div className="cube-face bottom"></div>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <span>BEHATRIX © 2026</span>
        <span>Digital innovation · Made for the future</span>
      </footer>
    </main>
  )
}

export default App
