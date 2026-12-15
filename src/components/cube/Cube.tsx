import './Cube.css'

function Cube() {
  return (
    <div className="cube-scene">
      {/* Questo div inclina il cubo avanti e indietro */}
      <div className="cube-tilt">
        {/* Questo div fa girare il cubo */}
        <div className="cube">
          {/* Le 6 facce del cubo */}
          <div className="cube-face front"></div>
          <div className="cube-face back"></div>
          <div className="cube-face right"></div>
          <div className="cube-face left"></div>
          <div className="cube-face top"></div>
          <div className="cube-face bottom"></div>
        </div>
      </div>
    </div>
  )
}

export default Cube