import PropTypes from 'prop-types'

export default function Alert({ alert }) {
  if (!alert) return null

  const label = alert.type.charAt(0).toUpperCase() + alert.type.slice(1).toLowerCase()

  return (
    <div className="toast-wrap" role="status" aria-live="polite">
      <div key={alert.msg + alert.type} className={`toast toast-${alert.type}`}>
        <strong>{label}</strong>
        <span>{alert.msg}</span>
      </div>
    </div>
  )
}

Alert.propTypes = {
  alert: PropTypes.shape({
    msg: PropTypes.string,
    type: PropTypes.string,
  }),
}
