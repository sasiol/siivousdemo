
function JobList({ jobs }) {
  return (
    <section className="job-list">
      <h2>Siivouskohteet</h2>

      {jobs.map((job) => (
        <div className="job-row" key={job.id}>
          <div>
            <strong>{job.name}</strong>
            <p>{job.address}</p>
          </div>

          <div>
            <span>{job.size}</span>
            <p>{job.estimatedHours ?? job.hours} h</p>
          </div>
        </div>
      ))}
    </section>
  )
}

export default JobList
