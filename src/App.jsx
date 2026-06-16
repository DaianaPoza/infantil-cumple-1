import Hero from './components/Hero.jsx'
import DateCard from './components/DateCard.jsx'
import PlaceCard from './components/PlaceCard.jsx'
import ConfirmationCard from './components/ConfirmationCard.jsx'
import Footer from './components/Footer.jsx'
import './App.css'

export default function App() {
  return (
    <>
      <Hero />
      <section className="party-details" aria-label="Detalles del cumpleaños">
        <DateCard />
        <PlaceCard />
      </section>
      <ConfirmationCard />
      <Footer />
    </>
  )
}
