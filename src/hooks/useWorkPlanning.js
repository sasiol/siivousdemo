
import { useState } from 'react'


//functiosn needed for assigning jobs to employees
function useWorkPlanning({
  employees,
  jobs,
  assignments,
  onAdd,
  onUpdate,
  onDelete,
}) {
  // State
  const [weekStart, setWeekStart] = useState('2026-11-30')
  const [selectedDates, setSelectedDates] = useState({})

  const [editingAssignmentId, setEditingAssignmentId] = useState(null)
  const [editDate, setEditDate] = useState('')
  const [editEmployeeId, setEditEmployeeId] = useState('')
  const [editStartTime, setEditStartTime] = useState('08:00')

  // Find a job or employee by ID
  function getJob(jobId) {
    return jobs.find((job) => job.id === jobId)
  }

  function getEmployee(employeeId) {
    return employees.find(
      (employee) => employee.id === employeeId
    )
  }

  // Get Monday to Friday for the selected week
  function getWeekDates(startDate) {
    const dates = []

    for (let i = 0; i < 5; i++) {
      const date = new Date(`${startDate}T12:00:00`)
      date.setDate(date.getDate() + i)

      dates.push(
        `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
      )
    }

    return dates
  }

  const weekDates = getWeekDates(weekStart)

  // Find assignments for the selected week
  const weekAssignments = assignments.filter((assignment) =>
    weekDates.includes(assignment.date)
  )

  const scheduledJobIds = weekAssignments.map(
    (assignment) => assignment.jobId
  )

  const unscheduledJobs = jobs.filter(
    (job) => !scheduledJobIds.includes(job.id)
  )

  // Calculate an employee's working hours on a particular day
  function getTotalHours(employeeId, date) {
    return assignments.reduce((total, assignment) => {
      if (
        assignment.employeeId !== employeeId ||
        assignment.date !== date
      ) {
        return total
      }

      const job = getJob(assignment.jobId)

      return total + (job?.estimatedHours ?? job?.hours ?? 0)
    }, 0)
  }

  // Add a job to the schedule
    function assignJob(jobId, employeeId, date, startTime = '08:00') {
      if (!employeeId || !date) return

      onAdd({
        id: crypto.randomUUID(),
        jobId,
        employeeId: Number(employeeId),
        date,
        startTime,
      })
    }

  // Update an existing assignment
  function changeAssignment(id, changes) {
    onUpdate(id, changes)
  }

  // Change the selected week
  function changeWeek(direction) {
    const date = new Date(`${weekStart}T12:00:00`)
    date.setDate(date.getDate() + direction * 7)

    const monday = date.getDay()
    date.setDate(date.getDate() + (monday === 0 ? -6 : 1 - monday))

    setWeekStart(
      `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
    )
  }

  // Format dates for display
  function formatDate(dateString) {
    return new Date(`${dateString}T12:00:00`).toLocaleDateString('fi-FI', {
      weekday: 'short',
      day: 'numeric',
      month: 'numeric',
    })
  }

  function getWeekLabel() {
    return `${formatDate(weekDates[0])} – ${formatDate(weekDates[4])}`
  }

  // Editing an assignment
  function startEditing(assignment) {
    setEditingAssignmentId(assignment.id)
    setEditDate(assignment.date)
    setEditEmployeeId(String(assignment.employeeId))
    setEditStartTime(assignment.startTime || '08:00')
  }

  function cancelEditing() {
    setEditingAssignmentId(null)
  }

  function saveEditing() {
    if (!editDate || !editEmployeeId || !editingAssignmentId) return

    onUpdate(editingAssignmentId, {
      date: editDate,
      employeeId: Number(editEmployeeId),
      startTime: editStartTime,
    })

    cancelEditing()
  }

  function removeAssignment(id) {
    onDelete(id)
    cancelEditing()
  }

  // Summary numbers
  const scheduledCount = weekAssignments.length
  const unscheduledCount = unscheduledJobs.length

  // Make these available to the component
  return {
    weekStart,
    weekDates,
    weekAssignments,
    unscheduledJobs,
    scheduledCount,
    unscheduledCount,

    selectedDates,
    setSelectedDates,

    editingAssignmentId,
    editDate,
    setEditDate,
    editEmployeeId,
    setEditEmployeeId,
    editStartTime,
    setEditStartTime,

    getJob,
    getEmployee,
    getTotalHours,
    assignJob,
    changeAssignment,
    changeWeek,
    formatDate,
    getWeekLabel,

    startEditing,
    cancelEditing,
    saveEditing,
    removeAssignment,
  }
}

export default useWorkPlanning
