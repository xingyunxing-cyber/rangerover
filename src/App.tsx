import Navbar from './components/Navbar'
import Hero from './components/Hero'
import PINNsSection from './components/PINNsSection'
import MediaSection from './components/MediaSection'
import MechanicsSection from './components/MechanicsSection'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      <Hero />
      <PINNsSection />
      <MediaSection />
      <MechanicsSection />
      <Footer />
    </div>
  )
}
