
function JobForm({
  form,
  editingId,
  onChange,
  onSubmit,
  onCancel,
}) {
  return (
    <form className="job-form" onSubmit={onSubmit}>
      <h2>
        {editingId !== null ? 'Muokkaa kohdetta' : 'Uusi siivouskohde'}
      </h2>

      <label>
        Kohteen nimi
        <input
          name="name"
          value={form.name}
          onChange={onChange}
          placeholder="Esim. Omakotitalo"
          required
        />
      </label>

      <label>
        Osoite
        <input
          name="address"
          value={form.address}
          onChange={onChange}
          placeholder="Esim. Koivukuja 12"
          required
        />
      </label>

      <label>
        Siivoustyyppi
        <select name="type" value={form.type} onChange={onChange}>
          <option>Ylläpitosiivous</option>
          <option>Muuttosiivous</option>
          <option>Ikkunanpesu</option>
          <option>Toimistosiivous</option>
          <option>Perussiivous</option>
        </select>
      </label>

      <label>
        Kohteen koko
        <select name="size" value={form.size} onChange={onChange}>
          <option>Pieni</option>
          <option>Keskikokoinen</option>
          <option>Suuri</option>
        </select>
      </label>

      <label>
        Arvioitu siivousaika (tuntia)
        <input
          type="number"
          name="estimatedHours"
          min="0.5"
          max="24"
          step="0.5"
          value={form.estimatedHours}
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
          {editingId !== null ? 'Tallenna muutokset' : 'Lisää kohde'}
        </button>
      </div>
    </form>
  )
}

export default JobForm
