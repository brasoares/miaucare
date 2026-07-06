import { useLocation, useNavigate } from 'react-router-dom'
import Button from '../components/Button'

// Página 404: rota coringa para URLs inexistentes.
// O hook useLocation lê a URL que o usuário tentou acessar.
export default function NotFound() {
  const location = useLocation()
  const navigate = useNavigate()

  return (
    <section className="notfound">
      <span className="notfound-emoji" role="img" aria-hidden="true">🙀</span>
      <h1>404</h1>
      <p>
        A página <code>{location.pathname}</code> não existe.
      </p>
      <Button onClick={() => navigate('/')}>Voltar para o início</Button>
    </section>
  )
}
