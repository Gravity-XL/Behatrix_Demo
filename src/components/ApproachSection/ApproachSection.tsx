
import './ApproachSection.css'
import type { CSSProperties } from 'react'

// SEZIONE APPROCCIO BEHATRIX

function ApproachSection() {
  const bars = [42, 78, 55, 68, 15, 12]

  return (
    <section className="approach-section">

      {/* INTRODUZIONE */}
      <div className="approach-intro">

        <div className="approach-copy">
          <h2>
            Cambiando l'<span>ordine</span>
            <br />
            <span>degli addendi</span>, il
            <br />
            risultato cambia?
          </h2>

          <h3>Nel comportamento sì.</h3>

          <p>
            Stessi canali, stessi medici, stesso budget:
            basta cambiare l'ordine perché l'esito sia diverso.
          </p>
        </div>

        {/* GRAFICO */}
        <div className="approach-chart">

          <div className="chart-sequence">
            <div className="chart-icon">
              <svg viewBox="0 0 24 24">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 7 9-7" />
              </svg>
            </div>

            <span>→</span>

            <div className="chart-icon">
              <svg viewBox="0 0 24 24">
                <rect x="3" y="5" width="18" height="16" rx="2" />
                <path d="M7 3v4M17 3v4M3 10h18" />
              </svg>
            </div>

            <span>→</span>

            <div className="chart-icon">
              <svg viewBox="0 0 24 24">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
              </svg>
            </div>
          </div>

          <div className="chart-graph">
            <div className="chart-guide" />

            <div className="chart-bars">
              {bars.map((height, index) => (
                <span
                  key={index}
                  style={{ '--bar-height': `${height}%` } as CSSProperties}
                />
              ))}
            </div>
          </div>

          <div className="chart-footer">
            <span>Stesse leve, ordine diverso</span>
          </div>

        </div>
      </div>

      {/* DIVISORE */}
      <div className="approach-divider" />

      {/* PRINCIPIO */}
      <div className="approach-principle">
        <h2>
          Tre assi. Un punto.{' '}
          <span>Il comportamento.</span>
        </h2>

        <p>
          Il medico non risponde allo stimolo.{' '}
          <strong>Risponde al significato che gli dà</strong>,
          nel contesto in cui decide.
        </p>
      </div>

      {/* COMPOSIZIONE GEOMETRICA */}
      <div className="approach-model">

        <div className="model-grid" />

        <div className="model-axis axis-stimulus">
          <div className="model-node">
            <span>01</span>
          </div>

          <div className="model-label">
            <span>Stimolo</span>
            <p>
              Ciò che il medico riceve: un messaggio,
              una visita, un evento.
            </p>
          </div>
        </div>

        <div className="model-axis axis-meaning">
          <div className="model-node">
            <span>02</span>
          </div>

          <div className="model-label">
            <span>Significato</span>
            <p>
              Che cosa quello stimolo rappresenta per lui.
            </p>
          </div>
        </div>

        <div className="model-axis axis-context">
          <div className="model-node">
            <span>03</span>
          </div>

          <div className="model-label">
            <span>Contesto</span>
            <p>
              Dove e in quali condizioni decide:
              il reparto, il territorio, il momento.
            </p>
          </div>
        </div>

        {/* STRUTTURA CENTRALE */}
        <div className="model-geometry">

          <div className="geometry-plane plane-one" />
          <div className="geometry-plane plane-two" />
          <div className="geometry-plane plane-three" />

          <div className="geometry-core">
            <span />
          </div>

        </div>

      </div>

      <div className="model-caption">
        <span>STIMOLO</span>
        <span className="caption-line" />
        <span>SIGNIFICATO</span>
        <span className="caption-line" />
        <span>CONTESTO</span>
      </div>

    </section>
  )
}

export default ApproachSection
