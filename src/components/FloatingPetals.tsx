export default function FloatingPetals() {
  const petals = Array.from({ length: 16 })
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {petals.map((_, i) => (
        <img
          key={i}
          src={'/pngkey.com-dahlia-png-2967558.png'}
          alt=""
          className="absolute w-8 h-8 sm:w-10 sm:h-10 object-contain opacity-40"
          style={{
            left: `${(i * 9) % 100}%`,
            top: `${(i * 13) % 100}%`,
            animation: `drift ${10 + (i % 5)}s linear ${(i % 7) * 0.7}s infinite`,
            filter: 'drop-shadow(0 2px 2px rgba(0,0,0,0.15))',
          }}
        />
      ))}
    </div>
  )
}
