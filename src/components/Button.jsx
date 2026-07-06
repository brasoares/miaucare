// Botão reutilizável com estilo próprio e animações (hover e clique).
// Recebe a variação visual e o tamanho via props.
export default function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}) {
  return (
    <button
      className={`btn btn-${variant} btn-${size} ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  )
}
