
function EmployeeCard({ employee, onEdit, onDelete }) {
  return (
    <article className="employee-card">
      <div className="employee-info">
        <h3>{employee.name}</h3>
        <p>{employee.email}</p>
        <p>{employee.phone}</p>
      </div>

      <div className="employee-details">
        <span>{employee.employmentType}</span>
        <strong>{employee.maxHours} h / päivä</strong>
      </div>

      <div className="employee-actions">
        <button
          className="secondary-button"
          onClick={() => onEdit(employee)}
        >
          Muokkaa
        </button>

        <button
          className="delete-button"
          onClick={() => onDelete(employee.id)}
        >
          Poista
        </button>
      </div>
    </article>
  )
}

export default EmployeeCard
