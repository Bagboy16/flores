import { useState } from 'react'
import Hero from './components/Hero'
import LetterModal from './components/LetterModal'
import FloatingPetals from './components/FloatingPetals'
import FloatingBouquets from './components/FloatingBouquets'
import Gallery from './components/Gallery'
import BunniesStrip from './components/BunniesStrip'

export default function App() {
  const [open, setOpen] = useState(false)

  return (
    <div className="relative min-h-screen text-stone-800">
      <div aria-hidden className="fixed inset-0 -z-10">
        <img
          src="/bg1-1.png"
          alt="Background flowers"
          className="w-full h-full object-cover blur-sm scale-105"
        />
        <div className="absolute inset-0 bg-white/70" />
      </div>
  <FloatingPetals />
  <FloatingBouquets />
      <Hero onOpen={() => setOpen(true)} />
  <Gallery />
  <BunniesStrip />
  <LetterModal open={open} onClose={() => setOpen(false)} />
    </div>
  )
}
