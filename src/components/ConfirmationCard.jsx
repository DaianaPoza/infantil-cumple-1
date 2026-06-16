import './ConfirmationCard.css'

export default function ConfirmationCard() {
  return (
    <section className="confirmation-section" aria-labelledby="confirmation-title">
      <form className="confirmation-card">
        <div className="confirmation-card__header">
          <div className="confirmation-card__icon" aria-hidden="true">
            <span className="guests-icon">
              <span />
            </span>
          </div>

          <div className="confirmation-card__heading">
            <h2 id="confirmation-title">¿Nos acompañás?</h2>
            <span />
          </div>
        </div>

        <label className="confirmation-card__field">
          <span>Nombre</span>
          <input type="text" name="nombre" placeholder="Tu nombre" autoComplete="given-name" />
        </label>

        <label className="confirmation-card__field">
          <span>Apellido</span>
          <input type="text" name="apellido" placeholder="Tu apellido" autoComplete="family-name" />
        </label>

        <label className="confirmation-card__field">
          <span>Cantidad de invitados</span>
          <select name="invitados" defaultValue="">
            <option value="" disabled>
              Seleccionar
            </option>
            <option value="1">1 invitado</option>
            <option value="2">2 invitados</option>
            <option value="3">3 invitados</option>
            <option value="4">4 invitados</option>
            <option value="5">5 invitados</option>
          </select>
        </label>

        <button className="confirmation-card__button" type="submit">
          <span aria-hidden="true">✓</span>
          <span>Confirmar asistencia</span>
        </button>
      </form>
    </section>
  )
}
