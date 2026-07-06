// Indicador de carregamento exibido enquanto a "requisição" simulada roda.
export default function Spinner({ message = 'Carregando...' }) {
  return (
    <div className="spinner-wrap" role="status" aria-live="polite">
      <span className="spinner" aria-hidden="true" />
      <p>{message}</p>
    </div>
  )
}
