import Button from './Button'
import StatusBadge from './StatusBadge'
import Tooltip from './Tooltip'
import { formatDate } from '../utils/dates'
import { getDoseStatus } from '../utils/status'

// Linha reutilizável da timeline de doses (vacinas e vermífugos).
export default function DoseItem({ dose, onMarkApplied }) {
  const status = getDoseStatus(dose)

  return (
    <li className={`dose-item dose-${status}`}>
      <div className="dose-header">
        <span className="dose-name">
          {dose.name}
          <Tooltip text={dose.info}>
            <span
              className="info-icon"
              tabIndex={0}
              role="img"
              aria-label={`Sobre ${dose.name}`}
            >
              ℹ️
            </span>
          </Tooltip>
        </span>
        <StatusBadge status={status} />
      </div>
      <p className="dose-dates">
        Prevista: {formatDate(dose.dueDate)}
        {dose.appliedDate && <> · Aplicada: {formatDate(dose.appliedDate)}</>}
      </p>
      {!dose.appliedDate && (
        <Button size="sm" variant="ghost" onClick={() => onMarkApplied(dose)}>
          Marcar como aplicada
        </Button>
      )}
    </li>
  )
}
