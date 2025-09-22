export default function FloatingBouquets() {
  const bouquets = [
    '/pngkey.com-flowers-bouquet-png-5764322.png',
    '/pngkey.com-bouquet-of-flowers-png-1040869.png',
    '/pngkey.com-flowers-image-png-8704586.png',
  ]
  const items = Array.from({ length: 10 }).map((_, i) => ({
    src: bouquets[i % bouquets.length],
    size: 90 + (i % 3) * 40 + Math.round(Math.random() * 30),
    top: (10 + (i * 9)) % 80,
    delay: (i % 7) * 0.6,
    dur: 14 + (i % 5) * 2,
    side: i % 2 === 0 ? 'left' : 'right',
  }))
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden -z-[1]">
      {items.filter(it => it.side === 'left').map((it, i) => (
        <img
          key={`left-${i}`}
          src={it.src}
          alt=""
          className="absolute object-contain opacity-70 animate-sideLeft"
          style={{
            left: '-60px',
            top: `${it.top}%`,
            width: `${it.size}px`,
            height: 'auto',
            animationDelay: `${it.delay}s`,
            animationDuration: `${it.dur}s`,
            filter: 'blur(0.2px) drop-shadow(0 6px 6px rgba(0,0,0,0.18))',
          }}
        />
      ))}
      {items.filter(it => it.side === 'right').map((it, i) => (
        <img
          key={`right-${i}`}
          src={it.src}
          alt=""
          className="absolute object-contain opacity-70 animate-sideRight"
          style={{
            right: '-60px',
            top: `${it.top}%`,
            width: `${it.size}px`,
            height: 'auto',
            animationDelay: `${it.delay}s`,
            animationDuration: `${it.dur + 2}s`,
            filter: 'blur(0.2px) drop-shadow(0 6px 6px rgba(0,0,0,0.18))',
          }}
        />
      ))}
    </div>
  )
}
