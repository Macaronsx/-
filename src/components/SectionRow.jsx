import DramaCard from './DramaCard'
import { IconChevronRight } from '../icons'

/**
 * SectionRow — labelled horizontal scroll strip.
 *
 * Props:
 *   title     — section heading
 *   items     — array of drama data objects
 *   showMore  — show "▶" chevron on the right of title (default false)
 *   showDate  — pass date prop down to DramaCard (Coming Soon)
 */
export default function SectionRow({ title, items, showMore = false, showDate = false }) {
  return (
    <section className="mt-5">
      {/* Section header */}
      <div className="flex items-center justify-between px-4 mb-3">
        <h3 className="text-white font-bold text-base">{title}</h3>
        {showMore && (
          <button className="flex items-center text-dw-text-2 text-xs gap-0.5 active:opacity-70">
            More <IconChevronRight className="w-3 h-3" />
          </button>
        )}
      </div>

      {/* Scroll track — visible 3 cards + half of the 4th */}
      <div className="flex gap-3 overflow-x-auto no-scrollbar px-4 pb-1">
        {items.map((item) => (
          <DramaCard key={item.id} item={item} showDate={showDate} />
        ))}
        {/* Spacer so last card isn't flush with edge */}
        <div className="flex-shrink-0 w-2" />
      </div>
    </section>
  )
}
