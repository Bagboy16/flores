const photos = [
  { src: '/liz1.jpg', caption: 'Hermosa como siempre' },
  { src: '/liz2.jpg', caption: 'Divina' },
  { src: '/lizandme1.jpeg', caption: 'Nosotros' },
  { src: '/lizandme2.jpg', caption: 'Juntos' },
  { src: '/lizandme3.jpg', caption: 'Un momento' },
  { src: '/lizandme4.jpg', caption: 'Mi vista favorita' },
]

export default function Gallery() {
  return (
    <section id="gallery" className="mx-auto max-w-5xl px-6 pb-24">
      <h2 className="font-display text-2xl text-sunflower-700 mb-6">Algunos de nuestros recuerdos, lindos recuerdos...</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {photos.map((p, i) => (
          <figure
            key={p.src}
            className="relative bg-white shadow-xl rounded-xl p-3 pt-4 pb-6 overflow-hidden animate-sineX"
            style={{
              transform: `rotate(${(i % 2 === 0 ? -3 : 3)}deg)`,
              animationDelay: `${(i % 5) * 0.6}s`,
            }}
          >
            <div className="bg-white rounded-md overflow-hidden border border-stone-200">
              <img src={p.src} alt={p.caption} className="w-full h-64 object-cover" />
            </div>
            <figcaption className="mt-2 text-center text-stone-700 font-script text-lg">
              {p.caption}
            </figcaption>
            <div className="absolute inset-0 rounded-xl pointer-events-none" style={{ boxShadow: 'inset 0 0 40px rgba(0,0,0,0.06)' }} />
          </figure>
        ))}
      </div>
    </section>
  )
}
