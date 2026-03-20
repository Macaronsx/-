import { IconPlay } from '../icons'

/**
 * ContinueWatching — floating sticky bar near the bottom of the feed.
 * Shows last-watched drama with a resume button.
 */
export default function ContinueWatching({
  title = 'Move Aside! I\'m the Final Boss',
  episode = 1,
  progress = 0.35,
}) {
  return (
    <div className="mx-4 mt-5 rounded-xl overflow-hidden border border-dw-border bg-dw-surface">
      <div className="flex items-center gap-3 px-3 py-3">
        {/* Mini thumbnail */}
        <div className="relative w-16 h-10 rounded-md overflow-hidden flex-shrink-0 bg-gradient-to-br from-purple-900 to-pink-900">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-6 h-6 rounded-full bg-black/50 flex items-center justify-center border border-white/30">
              <IconPlay className="w-2.5 h-2.5 text-white ml-0.5" />
            </div>
          </div>
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <p className="text-white text-xs font-semibold truncate">{title}</p>
          <p className="text-dw-text-2 text-[11px] mt-0.5">Ep {episode} · Continue watching</p>
          {/* Progress bar */}
          <div className="mt-1.5 h-[2px] bg-dw-border rounded-full overflow-hidden">
            <div
              className="h-full bg-dw-pink rounded-full"
              style={{ width: `${progress * 100}%` }}
            />
          </div>
        </div>

        {/* Resume button */}
        <button className="flex items-center gap-1 bg-dw-pink text-white text-[11px] font-bold px-3 py-1.5 rounded-full active:opacity-80 flex-shrink-0">
          <IconPlay className="w-2.5 h-2.5" />
          Resume
        </button>
      </div>
    </div>
  )
}
