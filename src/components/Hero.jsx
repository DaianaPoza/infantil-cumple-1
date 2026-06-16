import balloonsImage from '../assets/balloons.png'
import './Hero.css'

export default function Hero() {
  return (
    <section className="birthday-hero" aria-labelledby="birthday-title">
      <div className="birthday-hero__copy">
        <div className="birthday-hero__ribbon">Estás invitado</div>

        <h1 id="birthday-title" className="birthday-hero__title">
          Tomás
        </h1>

        <div className="birthday-hero__age">
          <span className="birthday-hero__burst birthday-hero__burst--left" />
          <span>Cumple 7 años!</span>
          <span className="birthday-hero__burst birthday-hero__burst--right" />
        </div>

        <div className="birthday-hero__divider" aria-hidden="true">
          <span />
          <strong>★</strong>
          <span />
        </div>

        <p className="birthday-hero__text">
          Te espero para festejar juntos
          <br />
          una tarde llena de juegos, risas y diversión.
        </p>
      </div>

      <div className="birthday-hero__art" aria-hidden="true">
        <img
          className="birthday-hero__balloons"
          src={balloonsImage}
          alt=""
        />
      </div>
    </section>
  )
}
