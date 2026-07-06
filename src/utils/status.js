// Regras de negócio da carteirinha: o status de cada dose é calculado
// em tempo real a partir da data atual, e não gravado no JSON.
import { daysUntil } from './dates'

export const SOON_DAYS = 10

export function getDoseStatus(dose) {
  if (dose.appliedDate) return 'applied'
  const days = daysUntil(dose.dueDate)
  if (days < 0) return 'overdue'
  if (days <= SOON_DAYS) return 'soon'
  return 'scheduled'
}

export const STATUS_LABELS = {
  applied: 'Em dia',
  overdue: 'Atrasada',
  soon: 'Vence em breve',
  scheduled: 'Agendada',
}

// Resumo por pet: quantas doses em cada situação
export function summarizePet(pet) {
  const statuses = pet.vaccines.map(getDoseStatus)
  return {
    applied: statuses.filter((s) => s === 'applied').length,
    soon: statuses.filter((s) => s === 'soon').length,
    overdue: statuses.filter((s) => s === 'overdue').length,
  }
}

// Todas as doses ainda não aplicadas, de todos os pets, em ordem de data
export function getPendingDoses(pets) {
  return pets
    .flatMap((pet) =>
      pet.vaccines
        .filter((dose) => !dose.appliedDate)
        .map((dose) => ({ pet, dose })),
    )
    .sort((a, b) => a.dose.dueDate.localeCompare(b.dose.dueDate))
}
