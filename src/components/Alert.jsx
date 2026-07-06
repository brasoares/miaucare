import { useEffect } from 'react'

// Alerta de feedback (sucesso, erro ou aviso).
// Quando autoClose está ativo, o alerta se fecha sozinho após 4 segundos.
export default function Alert({ type = 'success', children, onClose, autoClose = true }) {
  useEffect(() => {
    if (!autoClose || !onClose) return
    const timer = setTimeout(onClose, 4000)
    return () => clearTimeout(timer)
  }, [autoClose, onClose])

  return (
    <div className={`alert alert-${type}`} role="status">
      <span>{children}</span>
      {onClose && (
        <button className="alert-close" onClick={onClose} aria-label="Fechar aviso">
          ✕
        </button>
      )}
    </div>
  )
}
