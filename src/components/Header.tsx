import { Link } from 'react-router-dom'

export default function Header() {
  return (
    <header className="site-header">
      <span className="site-header__logo">StitchWiki</span>
      <nav className="site-header__nav">
        <Link to="/">Home</Link>
        <Link to="/browse">Browse</Link>
      </nav>
    </header>
  )
}