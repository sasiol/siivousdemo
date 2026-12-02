
function Sidebar({ activeView, onNavigate }) {
  return (
    <aside className="sidebar">
      <h2>SiivousDemo</h2>

      <nav>
        <a
          href="#"
          onClick={(event) => {
            event.preventDefault()
            onNavigate('shifts')
          }}
          className={activeView === 'shifts' ? 'active' : ''}
        >
          Työvuorot
        </a>

        <a
          href="#"
          onClick={(event) => {
            event.preventDefault()
            onNavigate('jobs')
          }}
          className={activeView === 'jobs' ? 'active' : ''}
        >
          Siivouskohteet
        </a>

        <a
          href="#"
          onClick={(event) => {
            event.preventDefault()
            onNavigate('employees')
          }}
          className={activeView === 'employees' ? 'active' : ''}
        >
          Työntekijät
        </a>
      </nav>
    </aside>
  )
}

export default Sidebar
