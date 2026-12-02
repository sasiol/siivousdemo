function WarningBanner({ employees }) {
  const overloadedEmployees = employees.filter(
    employee => employee.hours > employee.maxHours
  )

  if (overloadedEmployees.length === 0) {
    return null
  }

  return (
    <div className="warning-banner">
      <h3>Huomio: Työpäivän tuntimäärä ylittyy</h3>

      {overloadedEmployees.map(employee => (
        <p key={employee.name}>
          {employee.name}: {employee.hours} h / {employee.maxHours} h
        </p>
      ))}
    </div>
  )
}

export default WarningBanner