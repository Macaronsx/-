import { useRef, useState, useEffect } from 'react'
import { IconPlay, IconBookmark } from '../icons'

/**
 * HeroCarousel — full-width, edge-to-edge poster slider.
 * Each slide is ~50% of viewport height with gradient text overlay.
 */
export default function HeroCarousel({ slides }) {
  const trackRef = useRef(null)
  const [current, setCurrent] = useState(0)

  // Observe which slide is snapped into view
  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.dataset.idx)
            setCurrent(idx)
          }
        })
      },
      { root: track, threshold: 0.6 }
    )

    track.querySelectorAll('[data-idx]').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="relative">
      {/* Slide track */}
      <div
        ref={trackRef}
        className="flex overflow-x-auto no-scrollbar snap-x-mandatory"
      >
        {slides.map((slide, idx) => (
          <Slide key={slide.id} slide={slide} idx={idx} />
        ))}
      </div>

      {/* Dot indicators */}
      <div className="flex justify-center gap-1.5 pt-3 pb-1">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => {
              const track = trackRef.current
              const child = track?.children[idx]
              child?.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' })
            }}
            className={[
              'rounded-full transition-all duration-300',
              idx === current
                ? 'w-4 h-1.5 bg-dw-pink'
                : 'w-1.5 h-1.5 bg-white/30',
            ].join(' ')}
          />
        ))}
      </div>
    </div>
  )
}

function Slide({ slide, idx }) {
  return (
    <div
      data-idx={idx}
      className="relative flex-shrink-0 w-full snap-start overflow-hidden"
      style={{ height: '52vw', minHeight: 200, maxHeight: 320 }}
    >
      {/* Poster background — gradient swatch acting as cover art */}
      <div className={`absolute inset-0 bg-gradient-to-b ${slide.gradient}`} />

      {/* Simulated figure silhouette */}
      <div className="absolute inset-0 flex items-center justify-center opacity-20">
        <div className="w-24 h-40 bg-white/10 rounded-t-full" />
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute inset-0 hero-gradient" />

      {/* Content overlay */}
      <div className="absolute bottom-0 left-0 right-0 px-4 pb-3 flex flex-col gap-2">
        {/* Badge */}
        <div className="flex items-center gap-1.5">
          <span
            className="text-[10px] font-black tracking-widest px-2 py-0.5 rounded"
            style={{ background: slide.accentColor, color: '#fff' }}
          >
            {slide.badge}
          </span>
        </div>

        {/* Title */}
        <h2 className="text-white font-black text-xl leading-tight max-w-[80%] drop-shadow">
          {slide.title}
        </h2>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          {slide.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] border border-white/40 text-white/80 px-2 py-0.5 rounded-sm"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Action buttons */}
        <div className="flex gap-2 mt-0.5">
          <button className="flex items-center gap-1.5 bg-dw-pink text-white text-xs font-bold px-5 py-2 rounded-full active:opacity-80 transition-opacity">
            <IconPlay className="w-3 h-3" />
            Play
          </button>
          <button className="flex items-center gap-1.5 border border-white/40 text-white text-xs font-semibold px-4 py-2 rounded-full bg-black/40 active:opacity-80 transition-opacity">
            <IconBookmark className="w-3 h-3" />
            Add
          </button>
        </div>
      </div>
    </div>
  )
}
