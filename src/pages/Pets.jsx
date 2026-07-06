import { useEffect, useState } from 'react'
import { fetchPets } from '../services/api'
import PetCard from '../components/PetCard'
import SearchBar from '../components/SearchBar'
import Spinner from '../components/Spinner'
import EmptyState from '../components/EmptyState'
import Button from '../components/Button'
import Alert from '../components/Alert'

// Página Meus Pets: busca e lista de cards com navegação para o detalhe.
export default function Pets() {
  const [pets, setPets] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    fetchPets()
      .then(setPets)
      .catch(() => setError(true))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <Spinner message="Buscando os gatinhos..." />
  if (error) {
    return (
      <Alert type="error" autoClose={false}>
        Erro ao carregar os dados. Recarregue a página e tente novamente.
      </Alert>
    )
  }

  const term = search.trim().toLowerCase()
  const filtered = pets.filter(
    (pet) =>
      pet.name.toLowerCase().includes(term) ||
      pet.coat.toLowerCase().includes(term),
  )

  return (
    <section className="pets-page">
      <h1>Meus Pets</h1>
      <p className="muted">
        Busque pelo nome ou pela pelagem para abrir a carteirinha de cada um.
      </p>
      <SearchBar
        value={search}
        onChange={setSearch}
        placeholder="Buscar gatinho..."
      />
      {filtered.length === 0 ? (
        <EmptyState title={`Nenhum gatinho encontrado para "${search}"`}>
          <Button variant="ghost" size="sm" onClick={() => setSearch('')}>
            Limpar busca
          </Button>
        </EmptyState>
      ) : (
        <div className="pet-grid">
          {filtered.map((pet) => (
            <PetCard key={pet.id} pet={pet} />
          ))}
        </div>
      )}
    </section>
  )
}
