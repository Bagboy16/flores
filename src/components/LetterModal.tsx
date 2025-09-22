import { useEffect, useMemo, useRef, useState } from 'react'

type Props = {
  open: boolean
  onClose: () => void
}

const message = `Mi niña hermosa,

Cada vez que veo flores amarillas, pienso en la calidez que traes a mi vida. Eres mi rayo de sol en las mañanas tranquilas, mi risa en el suave intermedio y la calma gentil al final del día.

Gracias por la forma en que escuchas, por la forma en que te importa y por la forma en que haces que los pequeños momentos se sientan como los grandes. Estoy infinitamente agradecido por ti: tu corazón, tu sonrisa, tu mano en la mía.

Desde que te conocí, conocí lo que es en verdad sentirse amado. Adoro no cada parte de tí, sino absolutamente todo lo que representas. Eres más que mi novia, eres mi mejor amiga, mi confidente, mi apoyo, mi eterna compañera y mi futura esposa.

No puedo esperar a seguir construyendo recuerdos contigo, a seguir aprendiendo de ti y a seguir amándote más profundamente cada día.

No hay palabras suficientes para expresar cuánto significas para mí, pero espero que este pequeño gesto te dé una idea de la inmensidad de mi amor por ti.

Te amo, hoy y cada día.

Siempre,
Isaac`

export default function LetterModal({ open, onClose }: Props) {
  const [typed, setTyped] = useState('')
  const indexRef = useRef(0)
  const intervalRef = useRef<number | null>(null)

  // Split by Unicode code points to avoid breaking multi-byte chars
  const chars = useMemo(() => [...message], [])

  useEffect(() => {
    // Always clear any existing timer first
    if (intervalRef.current) {
      window.clearInterval(intervalRef.current)
      intervalRef.current = null
    }

    if (!open) {
      setTyped('')
      indexRef.current = 0
      return
    }

    // Reset state when opening
    setTyped('')
    indexRef.current = 0

    intervalRef.current = window.setInterval(() => {
      const i = indexRef.current
      if (i >= chars.length) {
        if (intervalRef.current) window.clearInterval(intervalRef.current)
        intervalRef.current = null
        return
      }
      const nextI = i + 1
      indexRef.current = nextI
      // Deterministic slice avoids interleaved updates
      setTyped(message.slice(0, nextI))
    }, 28)

    return () => {
      if (intervalRef.current) window.clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }, [open, chars])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-3 sm:p-6">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
  <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden">
        <div className="bg-gradient-to-r from-sunflower-400 to-sunflower-500 text-white px-6 py-4 flex items-center justify-between">
          <h2 className="font-display text-xl">Una carta, para ti</h2>
          <button onClick={onClose} className="px-3 py-1 rounded-full bg-white/20 hover:bg-white/30">Cerrar</button>
        </div>
        <div className="p-6 sm:p-8 bg-[url('/paper.webp')] bg-cover">
          <div className="relative">
            <pre className="whitespace-pre-wrap font-script text-xl leading-relaxed text-stone-800 inline-block align-top transform-gpu sm:rotate-[0.3deg] md:rotate-[0.6deg] animate-wobble">{typed}</pre>
            <span className="ml-1 inline-block w-2 h-6 bg-stone-800/70 align-top animate-blink" aria-hidden />
          </div>
        </div>
      </div>
    </div>
  )
}
