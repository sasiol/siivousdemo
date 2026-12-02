
function EmployeeForm({
  form,
  editingId,
  onChange,
  onSubmit,
  onCancel,
}) {
  return (
    <form className="employee-form" onSubmit={onSubmit}>
      <h2>
        {editingId !== null
          ? 'Muokkaa työntekijää'
          : 'Uusi työntekijä'}
      </h2>

      <label>
        Nimi
        <input
          name="name"
          value={form.name}
          onChange={onChange}
          placeholder="Etunimi Sukunimi"
          required
        />
      </label>

      <label>
        Sähköposti
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={onChange}
          placeholder="nimi@example.com"
          required
        />
      </label>

      <label>
        Puhelinnumero
        <input
          type="tel"
          name="phone"
          value={form.phone}
          onChange={onChange}
          placeholder="040 123 4567"
          required
        />
      </label>

      <label>
        Työsuhde
        <select
          name="employmentType"
          value={form.employmentType}
          onChange={onChange}
        >
          <option value="Kokoaikainen">Kokoaikainen</option>
          <option value="Osa-aikainen">Osa-aikainen</option>
        </select>
      </label>

      <label>
        Päivittäinen työaika (tuntia)
        <input
          type="number"
          name="maxHours"
          min="1"
          max="8"
          step="0.5"
          value={form.maxHours}
          onChange={onChange}
          required
        />
      </label>

      <div className="form-actions">
        <button
          type="button"
          className="secondary-button"
          onClick={onCancel}
        >
          Peruuta
        </button>

        <button type="submit" className="primary-button">
          {editingId !== null
            ? 'Tallenna muutokset'
            : 'Lisää työntekijä'}
        </button>
      </div>
    </form>
  )
}

export default EmployeeForm
