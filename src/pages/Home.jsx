import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { fetchPets } from '../services/api'
import { getPendingDoses, getDoseStatus, summarizePet } from '../utils/status'
import { formatDate } from '../utils/dates'
import PetCard from '../components/PetCard'
import StatusBadge from '../components/StatusBadge'
import Spinner from '../components/Spinner'
import Tooltip from '../components/Tooltip'
import Button from '../components/Button'
import Alert from '../components/Alert'

// Página inicial: painel com resumo geral, cards dos pets e próximas doses.
export default function Home() {
  const [pets, setPets] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    // Simula a chamada a um servidor lendo o JSON local
    fetchPets()
      .then(setPets)
      .catch(() => setError(true))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <Spinner message="Carregando o painel..." />
  if (error) {
    return (
      <Alert type="error" autoClose={false}>
        Erro ao carregar os dados. Recarregue a página e tente novamente.
      </Alert>
    )
  }

  const totals = pets.reduce(
    (acc, pet) => {
      const summary = summarizePet(pet)
      acc.applied += summary.applied
      acc.soon += summary.soon
      acc.overdue += summary.overdue
      return acc
    },
    { applied: 0, soon: 0, overdue: 0 },
  )
  const pending = getPendingDoses(pets).slice(0, 6)

  return (
    <section>
      <div className="hero">
        <h1>Bem-vindo ao MiauCare 🐾</h1>
        <p>
          A carteirinha digital de vacinação da Aurora, da Nova e do Órion.
          Acompanhe as doses aplicadas, os reforços que vencem em breve e as
          próximas que precisam de atenção.
        </p>
        <div className="hero-actions">
          <Button onClick={() => navigate('/pets')}>Ver meus pets</Button>
          <Button variant="ghost" onClick={() => navigate('/sobre')}>
            Sobre o projeto
          </Button>
        </div>
      </div>

      <div className="summary-grid">
        <div className="summary-card">
          <strong>{pets.length}</strong>
          <span>Gatinhos</span>
        </div>
        <div className="summary-card">
          <strong>{totals.applied}</strong>
          <span>Doses em dia</span>
        </div>
        <div className="summary-card">
          <strong>{totals.soon}</strong>
          <span>
            Vencem em breve{' '}
            <Tooltip text="Doses com data prevista nos próximos 10 dias.">
              <span className="info-icon" tabIndex={0} role="img" aria-label="O que significa vencem em breve">ℹ️</span>
            </Tooltip>
          </span>
        </div>
        <div className="summary-card">
          <strong>{totals.overdue}</strong>
          <span>
            Atrasadas{' '}
            <Tooltip text="Doses com data prevista já vencida e sem registro de aplicação.">
              <span className="info-icon" tabIndex={0} role="img" aria-label="O que significa atrasadas">ℹ️</span>
            </Tooltip>
          </span>
        </div>
      </div>

      <h2>Seus gatinhos</h2>
      <div className="pet-grid">
        {pets.map((pet) => (
          <PetCard key={pet.id} pet={pet} />
        ))}
      </div>

      <h2>Próximas doses</h2>
      {pending.length === 0 ? (
        <p className="muted">Nenhuma dose pendente. Tudo em dia! 🎉</p>
      ) : (
        <ul className="pending-list">
          {pending.map(({ pet, dose }) => (
            <li key={`${pet.id}-${dose.id}`} className="pending-item">
              <span className="pending-pet">
                {pet.emoji} {pet.name}
              </span>
              <span className="pending-dose">{dose.name}</span>
              <span className="pending-date">{formatDate(dose.dueDate)}</span>
              <StatusBadge status={getDoseStatus(dose)} />
              <Button
                size="sm"
                variant="ghost"
                onClick={() => navigate(`/pets/${pet.id}`)}
              >
                Ver
              </Button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
