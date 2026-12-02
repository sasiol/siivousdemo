
import { useState } from 'react'

function Workload({ employees, jobs, assignments }) {
  // Get today's date as YYYY-MM-DD
  const today = new Date()
  const todayString = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, '0'),
    String(today.getDate()).padStart(2, '0'),
  ].join('-')

  const [selectedDate, setSelectedDate] = useState(todayString)

  // Calculate the planned working hours for each employee on the selected day
  const employeeWorkloads = employees.map((employee) => {
    const employeeAssignments = assignments.filter(
      (assignment) =>
        String(assignment.employeeId) === String(employee.id) &&
        assignment.date === selectedDate
    )

    // Add up the hours of the  cleaning jobs
    const totalHours = employeeAssignments.reduce((total, assignment) => {
      const job = jobs.find(
        (item) => String(item.id) === String(assignment.jobId)
      )

      return total + (job?.estimatedHours ?? job?.hours ?? 0)
    }, 0)

    // Calculate how much of the employee's working time is used
    const percentage =
      employee.maxHours > 0
        ? (totalHours / employee.maxHours) * 100
        : 0

    return {
      ...employee,
      employeeAssignments,
      totalHours,
      percentage,
      isOverloaded: totalHours > employee.maxHours,
    }
  })

  return (
    <section className="employee-workload">
      <div className="section-heading">
        <div>
          <h2>Työntekijöiden työkuorma</h2>
          <p>Tarkastele työntekijöille suunniteltuja työtunteja.</p>
        </div>

        <label>
          Valitse päivä
          <input
            type="date"
            value={selectedDate}
            onChange={(event) => setSelectedDate(event.target.value)}
          />
        </label>
      </div>

      {/* Show the workload for each employee */}
      {employeeWorkloads.map((employee) => (
        <div className="employee-row" key={employee.id}>
          <div className="employee-info">
            <strong>{employee.name}</strong>
            <span>
              {employee.totalHours} h / {employee.maxHours} h
            </span>
          </div>

          <div className="progress-bar">
            <div
              className={`progress-fill ${employee.isOverloaded ? 'overloaded' : ''}`}
              style={{
                width: `${Math.min(employee.percentage, 100)}%`,
              }}
            />
          </div>

          {/* Show a warning if the planned hours exceed the available hours */}
          {employee.isOverloaded && (
            <p className="warning-text">
              Työaika ylittyy {employee.totalHours - employee.maxHours} tunnilla.
            </p>
          )}

          <small>
            {employee.employeeAssignments.length} aikataulutettua työtä
          </small>
        </div>
      ))}
    </section>
  )
}

export default Workload
