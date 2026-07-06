// Camada de "API" da aplicação.
// Conforme a especificação do MVP, as requisições a um servidor são SIMULADAS:
// em vez de chamar um backend real, lemos um arquivo JSON local e devolvemos
// os dados em uma Promise com um pequeno atraso, o que permite exibir
// indicadores de carregamento reais na interface.
import petsData from '../data/pets.json'

const DELAY_MS = 700
const clone = (value) => JSON.parse(JSON.stringify(value))

// Guarda, durante a sessão, as doses que o usuário marcou como aplicadas.
// Formato: { [petId]: { [doseId]: 'AAAA-MM-DD' } }.
// Assim a marcação continua valendo ao navegar entre as páginas, mesmo com
// as requisições sendo simuladas. Ao recarregar a página (F5), os dados
// voltam ao estado original do JSON.
const appliedDoses = {}

// Aplica as marcações da sessão sobre uma cópia dos dados originais.
function applySessionData(pet) {
  const marks = appliedDoses[pet.id]
  if (!marks) return pet
  return {
    ...pet,
    vaccines: pet.vaccines.map((vaccine) =>
      marks[vaccine.id]
        ? { ...vaccine, appliedDate: marks[vaccine.id] }
        : vaccine,
    ),
  }
}

// Registra uma dose como aplicada na sessão atual.
export function markDoseApplied(petId, doseId, appliedDate) {
  if (!appliedDoses[petId]) appliedDoses[petId] = {}
  appliedDoses[petId][doseId] = appliedDate
}

export function fetchPets() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(clone(petsData).map(applySessionData)), DELAY_MS)
  })
}

export function fetchPetById(id) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const pet = petsData.find((p) => p.id === id)
      resolve(pet ? applySessionData(clone(pet)) : null)
    }, DELAY_MS)
  })
}
