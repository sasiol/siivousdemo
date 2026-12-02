
import { useState, useRef } from 'react'
import useWorkPlanning from '../../../hooks/useWorkPlanning'

import ScheduleHeader from './ScheduleHeader'
import WeekBoard from './WeekBoard'
import UnscheduledJobs from './UnschedJobs'

function WorkPlanning({
  employees,
  jobs,
  assignments,
  onAdd,
  onUpdate,
  onDelete,
}) {
  const [pendingAssignment, setPendingAssignment] = useState(null)

  const planning = useWorkPlanning({
    employees,
    jobs,
    assignments,
    onAdd,
    onUpdate,
    onDelete,
  })

  const unscheduledJobsRef = useRef(null)

  // Scroll down to the unscheduled jobs
  function scrollToUnscheduled() {
    unscheduledJobsRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  }

 function handleAssignJob(jobId, employeeId, date, startTime) {
  const job = planning.getJob(jobId)
  const employee = planning.getEmployee(employeeId)

  if (!job || !employee || !date) return

  const jobHours = Number(job.estimatedHours ?? job.hours ?? 0)
  const remaining =
    employee.maxHours - planning.getTotalHours(employeeId, date)

  // Convert a time such as 08:30 into minutes
  function toMinutes(time) {
    const [hours, minutes] = time.split(':').map(Number)
    return hours * 60 + minutes
  }

  const newStart = toMinutes(startTime)
  const newEnd = newStart + jobHours * 60

  // Check whether this employee already has a job at the same time
  const hasOverlap = assignments.some((assignment) => {
    if (
      String(assignment.employeeId) !== String(employeeId) ||
      assignment.date !== date
    ) {
      return false
    }

    const existingJob = planning.getJob(assignment.jobId)
    if (!existingJob) return false

    const existingStart = toMinutes(assignment.startTime || '08:00')
    const existingHours = Number(
      existingJob.estimatedHours ?? existingJob.hours ?? 0
    )
    const existingEnd = existingStart + existingHours * 60

    return newStart < existingEnd && newEnd > existingStart
  })

  const exceedsHours = jobHours > remaining

  // Show a warning if the job overlaps or exceeds working hours
  if (hasOverlap || exceedsHours) {
    let message = ''

    if (hasOverlap) {
      message += 'Työntekijällä on jo toinen työ samaan aikaan. '
    }

    if (exceedsHours) {
      message += `Työntekijän työaika ylittyy ${(
        jobHours - remaining
      ).toFixed(1)} tunnilla.`
    }

    setPendingAssignment({
      jobId,
      employeeId,
      date,
      startTime,
      message,
    })

    return
  }

  planning.assignJob(jobId, employeeId, date, startTime)
  setPendingAssignment(null)
}

  function confirmAssignment() {
  if (!pendingAssignment) return

  planning.assignJob(
    pendingAssignment.jobId,
    pendingAssignment.employeeId,
    pendingAssignment.date,
    pendingAssignment.startTime
  )

  setPendingAssignment(null)
}

  function cancelAssignment() {
    setPendingAssignment(null)
  }

  return (
  <section className="work-schedule">
    <ScheduleHeader
    changeWeek={planning.changeWeek}
    getWeekLabel={planning.getWeekLabel}
    scheduledCount={planning.scheduledCount}
    unscheduledCount={planning.unscheduledCount}
    onUnscheduledClick={scrollToUnscheduled}
  />

    <WeekBoard
      planning={planning}
      employees={employees}
    />

    <div ref={unscheduledJobsRef}>
      <UnscheduledJobs
        jobs={planning.unscheduledJobs}
        employees={employees}
        planning={planning}
        onAssign={handleAssignJob}
        pendingAssignment={pendingAssignment}
        onConfirm={confirmAssignment}
        onCancel={cancelAssignment}
      />
    </div>
  </section>
)
}

export default WorkPlanning
