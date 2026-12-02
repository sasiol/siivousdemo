
function JobCard({ job, onEdit, onDelete }) {
  return (
    <article className="cleaning-job-card">
      <div className="job-card-info">
        <h3>{job.name}</h3>
        <p>{job.address}</p>

        <div className="job-tags">
          <span>{job.type}</span>
          <span>{job.size}</span>
        </div>
      </div>

      <div className="job-card-hours">
        <strong>{job.estimatedHours} h</strong>
        <span>Arvioitu kesto</span>
      </div>

      <div className="job-card-actions">
        <button
          className="secondary-button"
          onClick={() => onEdit(job)}
        >
          Muokkaa
        </button>

        <button
          className="delete-button"
          onClick={() => onDelete(job.id)}
        >
          Poista
        </button>
      </div>
    </article>
  )
}

export default JobCard
