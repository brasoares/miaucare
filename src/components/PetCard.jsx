import { useNavigate } from 'react-router-dom'
import Button from './Button'
import StatusBadge from './StatusBadge'
import { getAge } from '../utils/dates'
import { summarizePet } from '../utils/status'

// Card de pet reutilizado na Home e na página Meus Pets.
// Usa o hook useNavigate para levar o usuário à carteirinha do pet.
export default function PetCard({ pet }) {
  const navigate = useNavigate()
  const summary = summarizePet(pet)
  const status =
    summary.overdue > 0 ? 'overdue' : summary.soon > 0 ? 'soon' : 'applied'

  return (
    <article className="pet-card">
      <div
        className="pet-avatar"
        style={{ backgroundColor: `${pet.color}22`, borderColor: pet.color }}
      >
        <span role="img" aria-label={pet.name}>{pet.emoji}</span>
      </div>
      <h3>{pet.name}</h3>
      <p className="pet-meta">
        {getAge(pet.birthDate)} · {pet.sex} · {pet.coat}
      </p>
      <StatusBadge status={status} />
      <Button size="sm" onClick={() => navigate(`/pets/${pet.id}`)}>
        Ver carteirinha
      </Button>
    </article>
  )
}
