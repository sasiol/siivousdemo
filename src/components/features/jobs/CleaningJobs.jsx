
import useCleaningJobs from "../../../hooks/useCleaningJobs"
import JobForm from './JobForm'
import JobCard from './JobCard'

function CleaningJobs({ jobs, onAdd, onUpdate, onDelete }) {
   //alert('CleaningJobs component loaded')
  const {
    form,
    editingId,
    showForm,
    handleChange,
    handleSubmit,
    startEditing,
    resetForm,
    openNewForm,
  } = useCleaningJobs({ onAdd, onUpdate })
  

  return (
    <section className="cleaning-jobs">
      <div className="section-heading">
        <div>
          <h1>Siivouskohteet</h1>
          <p>
            Hallitse yrityksen siivouskohteita ja niiden arvioituja kestoja.
          </p>
        </div>

        <button
          className="primary-button"
          onClick={openNewForm}
        >
          + Lisää kohde
        </button>
      </div>

      {showForm && (
        <JobForm
          form={form}
          editingId={editingId}
          onChange={handleChange}
          onSubmit={handleSubmit}
          onCancel={resetForm}
        />
      )}

      <div className="job-cards">
        {jobs.length === 0 ? (
          <p>Ei vielä siivouskohteita. Lisää ensimmäinen kohde!</p>
        ) : (
          jobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              onEdit={startEditing}
              onDelete={onDelete}
            />
          ))
        )}
      </div>
    </section>
  )
}

export default CleaningJobs
