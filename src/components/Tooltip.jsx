// Tooltip com explicações rápidas. Aparece ao passar o mouse
// ou ao focar o elemento pelo teclado (acessibilidade).
export default function Tooltip({ text, children }) {
  return (
    <span className="tooltip">
      {children}
      <span className="tooltip-text" role="tooltip">{text}</span>
    </span>
  )
}
