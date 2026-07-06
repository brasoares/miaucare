// Campo de busca controlado: o estado vive na página que o utiliza
// e chega aqui via props (padrão de "lifting state up").
export default function SearchBar({ value, onChange, placeholder = 'Buscar...' }) {
  return (
    <div className="searchbar">
      <span className="searchbar-icon" aria-hidden="true">🔍</span>
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
      />
      {value && (
        <button
          className="searchbar-clear"
          onClick={() => onChange('')}
          aria-label="Limpar busca"
        >
          ✕
        </button>
      )}
    </div>
  )
}
