
import './FloatingWords.css'
import type { CSSProperties } from 'react'

// Parole che appariranno intorno al cubo
const words: string[] = [
  'CONSCIOUSNESS',
  'PERCEPTION',
  'BEHAVIOR',
  'INTELLIGENCE',
  'COGNITION',
  'AWARENESS',
  'NEURAL NETWORK',
  'MEMORY',
  'LEARNING',
  'SYNTHESIS',
  'LOGIC',
  'EVOLUTION',
]

// Componente FloatingWords: mostra le parole che compaiono intorno al cubo
function FloatingWords() {
  return (
    <div className="floating-words">
      {words.map((word, index) => (
        <span
          className="floating-word"
          key={word}
          style={{ '--word-index': index } as CSSProperties}
        >
          {word}
        </span>
      ))}
    </div>
  )
}

export default FloatingWords
