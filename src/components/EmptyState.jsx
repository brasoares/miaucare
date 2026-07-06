// Mensagem condicional contextual ("nenhum item encontrado", "pet não encontrado").
export default function EmptyState({ emoji = '😿', title, children }) {
  return (
    <div className="empty-state">
      <span className="empty-emoji" role="img" aria-hidden="true">{emoji}</span>
      <h3>{title}</h3>
      {children && <div className="empty-extra">{children}</div>}
    </div>
  )
}
