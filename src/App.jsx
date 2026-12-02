
import './App.css'
import { useState, useEffect } from 'react'

import CleaningJobs from './components/features/jobs/CleaningJobs'
import Sidebar from './components/layout/Sidebar'
import WorkPlanning from './components/features/schedule/WorkPlanning'
import Employees from './components/features/employees/Employees'

import assignmentsData from './data/mockAssignments.js'
import jobsData from './data/mockJobs'
import employeesData from './data/mockEmployees'

function App() {

  // Load saved assignments from localStorage, or use example data
  const [assignments, setAssignments] = useState(() => {
    const savedAssignments = localStorage.getItem('assignments')
    return savedAssignments ? JSON.parse(savedAssignments) : assignmentsData
  })

  // Save changes to assignments for when the page is opened again
  useEffect(() => {
    localStorage.setItem('assignments', JSON.stringify(assignments))
  }, [assignments])

  // Add a new assignment to the schedule
  function addAssignment(newAssignment) {
    setAssignments((current) => [...current, newAssignment])
  }

  // Update an existing assignment
  function updateAssignment(id, updatedAssignment) {
    setAssignments((current) =>
      current.map((assignment) =>
        assignment.id === id
          ? { ...assignment, ...updatedAssignment }
          : assignment
      )
    )
  }

  // Remove assignment 
  function deleteAssignment(id) {
    setAssignments((current) =>
      current.filter((assignment) => assignment.id !== id)
    )
  }

  // Load employees and save in localStorage
  const [employees, setEmployees] = useState(() => {
    const savedEmployees = localStorage.getItem('employees')
    return savedEmployees ? JSON.parse(savedEmployees) : employeesData
  })

  useEffect(() => {
    localStorage.setItem('employees', JSON.stringify(employees))
  }, [employees])

  function addEmployee(newEmployee) {
    setEmployees((current) => [...current, newEmployee])
  }

  function updateEmployee(id, updatedEmployee) {
    setEmployees((current) =>
      current.map((employee) =>
        employee.id === id
          ? { ...employee, ...updatedEmployee }
          : employee
      )
    )
  }

  function deleteEmployee(id) {
    setEmployees((current) =>
      current.filter((employee) => employee.id !== id)
    )
  }

  // Open the work planning page first
  const [activeView, setActiveView] = useState('shifts')

  // Load cleaning jobs and save any changes
  const [jobs, setJobs] = useState(() => {
    const savedJobs = localStorage.getItem('cleaningJobs')
    return savedJobs ? JSON.parse(savedJobs) : jobsData
  })

  useEffect(() => {
    localStorage.setItem('cleaningJobs', JSON.stringify(jobs))
  }, [jobs])

  function addJob(newJob) {
    setJobs((currentJobs) => [...currentJobs, newJob])
  }

  function updateJob(id, updatedJob) {
    setJobs((currentJobs) =>
      currentJobs.map((job) =>
        job.id === id ? { ...job, ...updatedJob } : job
      )
    )
  }

  function deleteJob(id) {
    setJobs((currentJobs) =>
      currentJobs.filter((job) => job.id !== id)
    )
  }

  return (
    <div className="app">
      <Sidebar
        activeView={activeView}
        onNavigate={setActiveView}
      />

      <main className="main-content">

        {/* weekly work schedule */}
        {(activeView === 'shifts' || activeView === 'schedule') && (
          <WorkPlanning
            employees={employees}
            jobs={jobs}
            assignments={assignments}
            onAdd={addAssignment}
            onUpdate={updateAssignment}
            onDelete={deleteAssignment}
          />
        )}

        {/* Employee management */}
        {activeView === 'employees' && (
          <Employees
            employees={employees}
            onAdd={addEmployee}
            onUpdate={updateEmployee}
            onDelete={deleteEmployee}
          />
        )}

        {/* Cleaning job management */}
        {activeView === 'jobs' && (
          <CleaningJobs
            jobs={jobs}
            onAdd={addJob}
            onUpdate={updateJob}
            onDelete={deleteJob}
          />
        )}
      </main>
    </div>
  )
}

export default App
