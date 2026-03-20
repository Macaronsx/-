import { IconLock, IconEye } from '../icons'

/**
 * DramaCard — compact 2:3 portrait card used in horizontal scroll rows.
 *
 * Props:
 *   item       — data object { title, views, gradient, locked }
 *   showViews  — show play-count badge (default true)
 *   showDate   — show a date label above the card (Coming Soon variant)
 */
export default function DramaCard({ item, showViews = true, showDate = false }) {
  return (
    <div className="flex-shrink-0 w-28">
      {/* Date label (Coming Soon only) */}
      {showDate && (
        <p className="text-dw-text-2 text-[11px] text-center mb-1.5">{item.date}</p>
      )}

      {/* Poster */}
      <div className="relative rounded-lg overflow-hidden" style={{ aspectRatio: '2/3' }}>
        {/* Cover gradient swatch */}
        <div className={`absolute inset-0 bg-gradient-to-b ${item.gradient}`} />

        {/* card gradient overlay */}
        <div className="absolute inset-0 card-gradient" />

        {/* Lock icon (Coming Soon / premium) */}
        {item.locked && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/40">
            <div className="w-10 h-10 rounded-full bg-black/60 flex items-center justify-center border border-white/20">
              <IconLock className="w-5 h-5 text-dw-gold" />
            </div>
          </div>
        )}

        {/* Pink corner badge for VIP-locked */}
        {item.locked && (
          <div className="absolute top-1.5 right-1.5 bg-dw-gold text-black text-[9px] font-black px-1.5 py-0.5 rounded">
            VIP
          </div>
        )}

        {/* Views count */}
        {showViews && item.views && !item.locked && (
          <div className="absolute bottom-1.5 left-1.5 flex items-center gap-0.5 text-white/80 text-[10px]">
            <IconEye className="w-3 h-3" />
            <span>{item.views}</span>
          </div>
        )}
      </div>

      {/* Title */}
      <p className="text-white text-[11px] mt-1.5 leading-tight line-clamp-2 px-0.5">
        {item.title}
      </p>
    </div>
  )
}
