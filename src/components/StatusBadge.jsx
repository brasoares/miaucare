import { STATUS_LABELS } from '../utils/status'

// Selo de status reutilizado na Home, nos cards e na carteirinha.
export default function StatusBadge({ status }) {
  return <span className={`badge badge-${status}`}>{STATUS_LABELS[status]}</span>
}
