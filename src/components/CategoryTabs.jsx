/**
 * CategoryTabs — horizontal tab row with pink underline on active tab.
 */
export default function CategoryTabs({ tabs, active, onChange }) {
  return (
    <div className="flex items-center px-4 gap-6 border-b border-dw-border">
      {tabs.map((tab) => {
        const isActive = tab === active
        return (
          <button
            key={tab}
            onClick={() => onChange(tab)}
            className={[
              'relative py-2.5 text-xs font-bold tracking-widest transition-colors',
              isActive ? 'text-white' : 'text-dw-text-3',
            ].join(' ')}
          >
            {tab}
            {isActive && (
              <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-dw-pink rounded-full" />
            )}
          </button>
        )
      })}
    </div>
  )
}
