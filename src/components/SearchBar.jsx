import { IconSearch } from '../icons'

/**
 * SearchBar — rounded pill at the top below the status bar.
 */
export default function SearchBar({ placeholder = 'Open Your Eyes, My Billiona…' }) {
  return (
    <div className="flex items-center gap-2 mx-4 my-2 px-4 py-2.5 bg-dw-surface rounded-pill border border-dw-border">
      <IconSearch className="w-4 h-4 text-dw-text-3 flex-shrink-0" />
      <span className="text-dw-text-3 text-sm truncate">{placeholder}</span>
    </div>
  )
}
