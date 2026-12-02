
import { useState } from 'react'

function useCleaningJobs({ onAdd, onUpdate }) {
  const emptyForm = {
    name: '',
    address: '',
    type: 'Ylläpitosiivous',
    size: 'Keskikokoinen',
    estimatedHours: 3,
  }

  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [showForm, setShowForm] = useState(false)

  // Update the form 
  function handleChange(event) {
    const { name, value } = event.target

    setForm((currentForm) => ({
      ...currentForm,
      [name]: value,
    }))
  }

  // Save the cleaning job or update an existing one
  function handleSubmit(event) {
    event.preventDefault()

    const job = {
      ...form,
      estimatedHours: Number(form.estimatedHours),
    }

    if (editingId !== null) {
      onUpdate(editingId, job)
    } else {
      onAdd({
        ...job,
        id: crypto.randomUUID(),
      })
    }

    resetForm()
  }

  // Filling the form
  function startEditing(job) {
    setForm({
      name: job.name,
      address: job.address,
      type: job.type,
      size: job.size,
      estimatedHours: job.estimatedHours,
    })

    setEditingId(job.id)
    setShowForm(true)
  }

  // Clear the form and close it
  function resetForm() {
    setForm({ ...emptyForm })
    setEditingId(null)
    setShowForm(false)
  }

  // Open an empty form fornew cleaning job
  function openNewForm() {
    resetForm()
    setShowForm(true)
  }

  return {
    form,
    editingId,
    showForm,
    handleChange,
    handleSubmit,
    startEditing,
    resetForm,
    openNewForm,
  }
}

export default useCleaningJobs
