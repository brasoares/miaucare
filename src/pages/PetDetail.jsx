import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { fetchPetById, markDoseApplied } from '../services/api'
import { formatDate, getAge, todayISO } from '../utils/dates'
import Spinner from '../components/Spinner'
import EmptyState from '../components/EmptyState'
import Button from '../components/Button'
import Modal from '../components/Modal'
import Alert from '../components/Alert'
import DoseItem from '../components/DoseItem'

// Carteirinha do pet. O hook useParams captura o :id da URL,
// que é usado para buscar o pet correspondente no "servidor" simulado.
export default function PetDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [pet, setPet] = useState(null)
  const [loading, setLoading] = useState(true)
  const [doseToConfirm, setDoseToConfirm] = useState(null)
  const [showSuccess, setShowSuccess] = useState(false)

  useEffect(() => {
    setLoading(true)
    fetchPetById(id)
      .then(setPet)
      .finally(() => setLoading(false))
  }, [id])

  // Ação crítica confirmada no modal: registra a dose como aplicada hoje.
  // Além de atualizar a tela na hora, guarda a marcação na sessão para que
  // ela continue valendo ao navegar para outras páginas e voltar.
  function confirmApplication() {
    const appliedDate = todayISO()
    markDoseApplied(pet.id, doseToConfirm.id, appliedDate)
    setPet((prev) => ({
      ...prev,
      vaccines: prev.vaccines.map((vaccine) =>
        vaccine.id === doseToConfirm.id
          ? { ...vaccine, appliedDate }
          : vaccine,
      ),
    }))
    setDoseToConfirm(null)
    setShowSuccess(true)
  }

  if (loading) return <Spinner message="Abrindo a carteirinha..." />

  if (!pet) {
    // Mensagem condicional para um id inexistente na URL
    return (
      <EmptyState title="Pet não encontrado" emoji="🙀">
        <p className="muted">
          Não existe nenhum gatinho com o identificador "{id}".
        </p>
        <Button onClick={() => navigate('/pets')}>Voltar para Meus Pets</Button>
      </EmptyState>
    )
  }

  const sortedDoses = [...pet.vaccines].sort((a, b) =>
    a.dueDate.localeCompare(b.dueDate),
  )

  return (
    <section>
      <Button variant="ghost" size="sm" onClick={() => navigate(-1)}>
        ← Voltar
      </Button>

      <div className="pet-profile">
        <div
          className="pet-avatar lg"
          style={{ backgroundColor: `${pet.color}22`, borderColor: pet.color }}
        >
          <span role="img" aria-label={pet.name}>{pet.emoji}</span>
        </div>
        <div>
          <h1>{pet.name}</h1>
          <p className="muted">
            Nascimento: {formatDate(pet.birthDate)} ({getAge(pet.birthDate)}) ·{' '}
            {pet.sex} · {pet.coat} · {pet.weightKg} kg
          </p>
        </div>
      </div>

      <h2>Carteirinha de vacinação</h2>
      <ul className="dose-list">
        {sortedDoses.map((dose) => (
          <DoseItem key={dose.id} dose={dose} onMarkApplied={setDoseToConfirm} />
        ))}
      </ul>

      <Modal
        open={Boolean(doseToConfirm)}
        title="Confirmar aplicação"
        confirmLabel="Sim, foi aplicada"
        onConfirm={confirmApplication}
        onCancel={() => setDoseToConfirm(null)}
      >
        <p>
          Registrar a dose <strong>{doseToConfirm?.name}</strong> como aplicada
          hoje para <strong>{pet.name}</strong>?
        </p>
      </Modal>

      {showSuccess && (
        <Alert type="success" onClose={() => setShowSuccess(false)}>
          Dose registrada com sucesso! 🎉
        </Alert>
      )}
    </section>
  )
}
