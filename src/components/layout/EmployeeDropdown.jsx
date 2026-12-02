
import { useState } from 'react'

function EmployeeDropdown({
  employees,
  job,
  date,
  getTotalHours,
  onSelect,
  selectedEmployeeId,
}) {
  const [isOpen, setIsOpen] = useState(false)

  const selectedEmployee = employees.find(
    (employee) => String(employee.id) === String(selectedEmployeeId)
  )

  const options = employees
    .map((employee) => {
      const remaining =
        employee.maxHours - getTotalHours(employee.id, date)

      const jobHours = Number(
        job.estimatedHours ?? job.hours ?? 0
      )

      const hasEnoughTime = remaining >= jobHours

      return {
        ...employee,
        remaining,
        hasEnoughTime,
      }
    })
    .sort((a, b) => b.remaining - a.remaining)

  function getStatus(employee) {
    return employee.hasEnoughTime ? 'available' : 'full'
  }

    function handleSelect(employee) {
      onSelect(employee.id)
      setIsOpen(false)
    }
    

  return (
    <div className="employee-dropdown">
      <button
        type="button"
        className="employee-dropdown-trigger"
        disabled={!date}
        onClick={() => setIsOpen(!isOpen)}
      >
        <span>
          {selectedEmployee
            ? selectedEmployee.name
            : 'Valitse työntekijä'}
        </span>

        <span className="dropdown-arrow">
          {isOpen ? '▲' : '▼'}
        </span>
      </button>

      {isOpen && (
        <div className="employee-dropdown-options">
          {options.map((employee) => {
            const status = getStatus(employee)

            return (
              <button
                type="button"
                className="employee-option"
                key={employee.id}
                onClick={() => handleSelect(employee)}
              >
                <span className="employee-option-name">
                  {employee.name}
                </span>

                <span className={`employee-availability ${status}`}>
                  <span className="availability-dot" />
                  {employee.remaining < 0
                    ? `Ylittää ${Math.abs(employee.remaining)} h`
                    : `${employee.remaining} h vapaana`}
                </span>
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default EmployeeDropdown
