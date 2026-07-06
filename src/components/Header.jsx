import { Link, useLocation } from 'react-router-dom'

// Cabeçalho reutilizado em TODAS as páginas.
// O hook useLocation lê a URL atual para destacar o link ativo do menu.
const LINKS = [
  { to: '/', label: 'Início' },
  { to: '/pets', label: 'Meus Pets' },
  { to: '/sobre', label: 'Sobre' },
]

export default function Header() {
  const { pathname } = useLocation()
  const isActive = (to) =>
    to === '/' ? pathname === '/' : pathname.startsWith(to)

  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="logo">
          <span role="img" aria-hidden="true">🐱</span> MiauCare
        </Link>
        <nav aria-label="Navegação principal">
          {LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={isActive(link.to) ? 'nav-link active' : 'nav-link'}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
