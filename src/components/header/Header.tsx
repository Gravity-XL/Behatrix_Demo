import './Header.css'

function Header() {
  return (
    <header className="navbar">
      {/* Logo */}
      <div className="brand">
        <span className="brand-symbol">B</span>
        <span>behatrix</span>
      </div>

      {/* Etichetta a destra con il pallino */}
      <span className="status">
        <span className="status-dot"></span>
        Technology for business
      </span>
    </header>
  )
}

export default Header