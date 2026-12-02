
import EmployeeDropdown from '../../layout/EmployeeDropdown'

function WeekBoard({ planning, employees }) {
  const {
    weekDates,
    weekAssignments,
    getJob,
    getEmployee,
    getTotalHours,
    editingAssignmentId,
    editDate,
    setEditDate,
    editEmployeeId,
    setEditEmployeeId,
    editStartTime,
    setEditStartTime,
    startEditing,
    cancelEditing,
    saveEditing,
    removeAssignment,
    formatDate,
  } = planning

  return (
    <div className="planning-section">
      <h2>Viikon työvuorot</h2>

      <div className="week-board">
        {weekDates.map((date) => {
          const dayAssignments = weekAssignments.filter(
            (assignment) => assignment.date === date
          )

          return (
            <div className="week-day-column" key={date}>
              <h3 className="week-day-heading">
                {formatDate(date)}
              </h3>

              {dayAssignments.length === 0 ? (
                <p className="empty-day">Ei töitä</p>
              ) : (
                dayAssignments.map((assignment) => {
                  const job = getJob(assignment.jobId)
                  const employee = getEmployee(assignment.employeeId)

                  if (!job) return null

                  const totalHours = getTotalHours(
                    assignment.employeeId,
                    date
                  )

                  const isEditing =
                    editingAssignmentId === assignment.id

                  return (
                    <article
                      className="scheduled-job-card"
                      key={assignment.id}
                    >
                      <span className="job-type">
                        {job.type || job.size || 'Siivous'}
                      </span>

                      <h4>{job.name}</h4>

                      <p>
                        {job.estimatedHours ?? job.hours ?? 0} h
                        {' · '}
                        {assignment.startTime || 'Ei aloitusaikaa'}
                      </p>

                      <p>
                        {employee?.name || 'Ei työntekijää'}
                      </p>

                      {employee &&
                        totalHours > employee.maxHours && (
                          <p className="warning-text">
                            Päivän työaika ylittyy!
                          </p>
                        )}

                      {!isEditing ? (
                        <>
                          <button
                            type="button"
                            className="edit-job-button"
                            onClick={() => startEditing(assignment)}
                          >
                            Muokkaa
                          </button>

                         
                        </>
                      ) : (
                        <div className="edit-assignment-form">
                          <div className="assignment-field">
                            <label>Päivä</label>

                            <select
                              value={editDate}
                              onChange={(event) =>
                                setEditDate(event.target.value)
                              }
                            >
                              {weekDates.map((day) => (
                                <option key={day} value={day}>
                                  {formatDate(day)}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div className="assignment-field">
                            <label>Työntekijä</label>

                            <EmployeeDropdown
                              employees={employees}
                              job={job}
                              date={editDate}
                              getTotalHours={(employeeId, selectedDate) =>
                                getTotalHours(employeeId, selectedDate) -
                                (
                                  String(assignment.employeeId) === String(employeeId) &&
                                  assignment.date === selectedDate
                                    ? Number(job.estimatedHours ?? job.hours ?? 0)
                                    : 0
                                )
                              }
                              selectedEmployeeId={editEmployeeId}
                              onSelect={(employeeId) =>
                                setEditEmployeeId(String(employeeId))
                              }
                            />
                          </div>

                          <div className="assignment-field">
                            <label>Aloitusaika</label>

                            <input
                              type="time"
                              value={editStartTime}
                              onChange={(event) =>
                                setEditStartTime(event.target.value)
                              }
                            />
                          </div>

                          <button type="button" onClick={saveEditing}>
                            Tallenna
                          </button>

                          <button
                            type="button"
                            className="cancel-edit-button"
                            onClick={cancelEditing}
                          >
                            Peruuta
                          </button>

                          <button
                            type="button"
                            className="remove-assignment-button"
                            onClick={() => removeAssignment(assignment.id)}
                          >
                            Poista aikataulusta
                          </button>
                        </div>
                      )}
                    </article>
                  )
                })
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default WeekBoard
