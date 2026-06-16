import './InfoCards.css'

export default function PlaceCard() {
  return (
    <article className="party-card party-card--place" aria-label="Lugar del cumpleaños">
      <div className="party-card__icon party-card__icon--pin" aria-hidden="true">
        <span className="pin-icon" />
      </div>

      <p className="party-card__eyebrow">Lugar</p>
      <h2 className="party-card__venue">Casa de Fiestas Las Glicinas</h2>

      <a
        className="party-card__route"
        href="https://www.google.com/maps/place/Casa+de+Fiestas+Las+Glicinas/@-34.9231808,-58.0020832,13z/data=!4m10!1m2!2m1!1scasa+de+fiestas+infantiles+la+plata!3m6!1s0x95a2e8a6adaeb115:0xfcef56109a043d73!8m2!3d-34.928182!4d-57.9328823!15sCiNjYXNhIGRlIGZpZXN0YXMgaW5mYW50aWxlcyBsYSBwbGF0YVolIiNjYXNhIGRlIGZpZXN0YXMgaW5mYW50aWxlcyBsYSBwbGF0YZIBFmZ1bmN0aW9uX3Jvb21fZmFjaWxpdHmaASNDaFpEU1VoTk1HOW5TMFZKUTBGblNVUXRMWEY1ZVZOUkVBReABAPoBBAgAEEY!16s%2Fg%2F1q62kc7t3?entry=ttu&g_ep=EgoyMDI2MDYxMC4wIKXMDSoASAFQAw%3D%3D"
        target="_blank"
        rel="noreferrer"
      >
        <span className="route-pin-icon" aria-hidden="true" />
        <span>Cómo llegar</span>
      </a>
    </article>
  )
}
