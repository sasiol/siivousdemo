
import useEmployees from '../../../hooks/useEmployees'
import EmployeeForm from './EmployeeForm'
import EmployeeCard from './EmployeeCard'

function Employees({ employees, onAdd, onUpdate, onDelete }) {
  const {
    form,
    editingId,
    showForm,
    handleChange,
    handleSubmit,
    resetForm,
    openNewForm,
    startEditing,
  } = useEmployees({ onAdd, onUpdate })

  return (
    <section className="employees-page">
      <div className="section-heading">
        <div>
          <h1>Työntekijät</h1>
          <p>Hallitse työntekijöiden tietoja ja työaikoja.</p>
        </div>

        <button
          className="primary-button"
          onClick={openNewForm}
        >
          + Lisää työntekijä
        </button>
      </div>

      {showForm && (
        <EmployeeForm
          form={form}
          editingId={editingId}
          onChange={handleChange}
          onSubmit={handleSubmit}
          onCancel={resetForm}
        />
      )}

      <div className="employee-cards">
        {employees.length === 0 ? (
          <p>Ei vielä työntekijöitä. Lisää ensimmäinen työntekijä!</p>
        ) : (
          employees.map((employee) => (
            <EmployeeCard
              key={employee.id}
              employee={employee}
              onEdit={startEditing}
              onDelete={onDelete}
            />
          ))
        )}
      </div>
    </section>
  )
}

export default Employees
