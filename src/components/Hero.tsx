type Props = { onOpen: () => void }

export default function Hero({ onOpen }: Props) {
  return (
    <header className="relative overflow-hidden">
      <div className="mx-auto max-w-5xl px-6 pt-20 pb-12 sm:pt-28 sm:pb-16">
        <div className="flex flex-col items-center text-center gap-6">
          <img
            src="/pngkey.com-flowers-bouquet-png-5764322.png"
            alt="Yellow bouquet"
            className="w-36 h-36 object-contain drop-shadow-md animate-float"
            draggable={false}
          />
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl text-sunflower-700">
            Para mi niña linda, el amor de mi vida
          </h1>
          <p className="max-w-xl text-stone-700/90">
            No puedo darte flores de verdad, pero aquí tienes un rincón en el que puedo mostrarte este pequeño detalle.
          </p>
          <div className="flex gap-4 mt-2">
            <button
              onClick={onOpen}
              className="rounded-full bg-sunflower-500 hover:bg-sunflower-600 active:bg-sunflower-700 text-white px-6 py-3 font-medium shadow-lg shadow-sunflower-500/30 transition"
            >
              Leer la carta
            </button>
          </div>
        </div>
      </div>
      
    </header>
  )
}
