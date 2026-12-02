
import { useState } from 'react'
import EmployeeDropdown from '../../layout/EmployeeDropdown'
function UnscheduledJobs({
  jobs,
  employees,
  planning,
  onAssign,
  pendingAssignment,
  onConfirm,
  onCancel,
}) {
  const [selectedTimes, setSelectedTimes] = useState({})

  const {
    selectedDates,
    setSelectedDates,
    weekDates,
    formatDate,
    getTotalHours,
  } = planning

  return (
    <div className="planning-section">
      <h2>Aikatauluttamattomat työt</h2>

      {jobs.length === 0 ? (
        <p>Kaikki työt on aikataulutettu tälle viikolle!</p>
      ) : (
        <div className="planning-grid">
          {jobs.map((job) => (
            <article className="planning-card" key={job.id}>
              <span className="job-type">
                {job.type || job.size || 'Siivous'}
              </span>

              <h3>{job.name}</h3>

              <p>
                Arvioitu työaika:{' '}
                {job.estimatedHours ?? job.hours ?? 0} h
              </p>

              <div className="assignment-field">
                <label>Lisää päivälle</label>

                <select
                  value={selectedDates[job.id] || ''}
                  onChange={(event) =>
                    setSelectedDates((current) => ({
                      ...current,
                      [job.id]: event.target.value,
                    }))
                  }
                >
                  <option value="">Valitse päivä</option>

                  {weekDates.map((date) => (
                    <option key={date} value={date}>
                      {formatDate(date)}
                    </option>
                  ))}
                </select>
              </div>


              <div className="assignment-field">
              <label>Aloitusaika</label>

              <select
                value={selectedTimes[job.id] || '08:00'}
                onChange={(event) =>
                  setSelectedTimes((current) => ({
                    ...current,
                    [job.id]: event.target.value,
                  }))
                }
              >
                {Array.from({ length: 12 }, (_, index) => {
                  const hour = String(index + 7).padStart(2, '0')
                  const time = `${hour}:00`

                  return (
                    <option key={time} value={time}>
                      {time}
                    </option>
                  )
                })}
              </select>
            </div>
              <div className="assignment-field">
                <label>Valitse työntekijä</label>

                <EmployeeDropdown
                  employees={employees}
                  job={job}
                  date={selectedDates[job.id] || ''}
                  getTotalHours={getTotalHours}
                  onSelect={(employeeId) =>
                    onAssign(
                      job.id,
                      employeeId,
                      selectedDates[job.id],
                      selectedTimes[job.id] || '08:00'
                    )
                  }
                />
              </div>

              {pendingAssignment?.jobId === job.id && (
                <div className="warning-text">
                 <p>
                  {pendingAssignment.message}
                  Haluatko silti aikatauluttaa työn?
                </p>

                  <button type="button" onClick={onConfirm}>
                    Aikatauluta silti
                  </button>

                  <button type="button" onClick={onCancel}>
                    Peruuta
                  </button>
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  )
}

export default UnscheduledJobs
