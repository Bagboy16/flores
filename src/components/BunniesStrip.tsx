export default function BunniesStrip() {
  const bunnies = [
    '/bunnyside.webp',
    '/bunny2.png',
    '/Rabbit-Bunny-PNG-High-Quality-Image.png',
  ]
  return (
  <div className="relative w-full mt-10 select-none">
      {/* Grass texture strip at the bottom with overlapped, staggered tiling */}
        <div
          className="absolute inset-x-0 -bottom-2 h-28 sm:h-32 md:h-36
                     bg-[url('/grass.png'),_url('/grass.png')] bg-repeat-x
                     bg-[length:280px_120%,280px_120%] bg-[position:0_6px,140px_6px] z-20"
        ></div>
      <div className="mx-auto max-w-5xl px-6 relative flex items-end justify-center gap-6 sm:gap-10 h-32 sm:h-36 md:h-40 z-10 bottom-16">
        {bunnies.map((src, i) => {
          const sizeClasses = [
            'h-28 sm:h-32 md:h-36', // large
            'h-20 sm:h-24 md:h-28', // small
            'h-24 sm:h-28 md:h-32', // medium
          ]
          const size = sizeClasses[i % sizeClasses.length]
          return (
            <img
              key={src}
              src={src}
              alt="Bunny"
              className={`w-auto object-contain drop-shadow-[0_6px_6px_rgba(0,0,0,0.25)] animate-bunnyWalk ${size} bottom-16`}
              style={{ animationDelay: `${i * 0.6}s` }}
              draggable={false}
            />
          )
        })}
      </div>
    </div>
  )
}
