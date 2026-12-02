
function ScheduleHeader({
  changeWeek,
  getWeekLabel,
  scheduledCount,
  unscheduledCount,
  onUnscheduledClick,
}) {
  return (
    <>
      <div className="section-heading">
        <div>
          <h1>Työvuorosuunnittelu</h1>
          <p>Suunnittele ja seuraa viikon siivoustöitä.</p>
        </div>
      </div>

      <div className="week-navigation">
        <button onClick={() => changeWeek(-1)}>
          Edellinen viikko
        </button>

        <strong>{getWeekLabel()}</strong>

        <button onClick={() => changeWeek(1)}>
          Seuraava viikko
        </button>
      </div>

      <div className="schedule-summary">
        <div className="summary-card">
          <span>Aikataulutetut työt</span>
          <strong>{scheduledCount}</strong>
          <small>tälle viikolle</small>
        </div>

        <button
          type="button"
          className="summary-card clickable-summary"
          onClick={onUnscheduledClick}
        >
          <span>Aikatauluttamattomat työt</span>
          <strong>{unscheduledCount}</strong>
          <small>odottavat aikataulutusta</small>
        </button>
      </div>
    </>
  )
}

export default ScheduleHeader
