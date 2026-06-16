import './Footer.css'

export default function Footer() {
  return (
    <footer className="birthday-footer" aria-label="Cierre de invitación">
      <div className="birthday-footer__cake" aria-hidden="true">
        <span className="cake-candle cake-candle--one" />
        <span className="cake-candle cake-candle--two" />
        <span className="cake-candle cake-candle--three" />
        <span className="cake-top" />
        <span className="cake-layer cake-layer--top" />
        <span className="cake-layer cake-layer--bottom" />
        <span className="cake-plate" />
      </div>

      <p className="birthday-footer__message">
        ¡Gracias por ser parte de
        <br />
        este día tan especial!
        <strong>¡Te esperamos!</strong>
      </p>

      <div className="birthday-footer__decor" aria-hidden="true">
        <span className="footer-confetti footer-confetti--coral" />
        <span className="footer-confetti footer-confetti--mint" />
        <span className="footer-heart" />
      </div>
    </footer>
  )
}
