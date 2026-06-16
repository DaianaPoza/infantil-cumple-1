import './InfoCards.css'

export default function DateCard() {
  return (
    <article className="party-card party-card--date" aria-label="Fecha del cumpleaños">
      <div className="party-card__icon party-card__icon--calendar" aria-hidden="true">
        <span className="calendar-icon">
          <span />
        </span>
      </div>

      <p className="party-card__eyebrow">Sábado</p>
      <p className="party-card__day">14</p>
      <p className="party-card__month">Noviembre</p>

      <div className="party-card__time">
        <span className="clock-icon" aria-hidden="true" />
        <span>16:00 hs</span>
      </div>
    </article>
  )
}
