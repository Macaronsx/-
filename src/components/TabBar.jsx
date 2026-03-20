import { IconHome, IconTV, IconList, IconGift, IconUser } from '../icons'

const ITEMS = [
  { key: 'home',    label: 'Home',    Icon: IconHome },
  { key: 'foryou',  label: 'For You', Icon: IconTV },
  { key: 'mylist',  label: 'MyList',  Icon: IconList },
  { key: 'rewards', label: 'Rewards', Icon: IconGift },
  { key: 'profile', label: 'Profile', Icon: IconUser },
]

/**
 * TabBar — bottom navigation with pink underline on the active tab.
 * A gold badge dot can be added to Rewards to indicate unclaimed reward.
 */
export default function TabBar({ active = 'home', onChange }) {
  return (
    <nav className="flex items-start justify-around px-2 pt-2 pb-6 border-t border-dw-border bg-black sticky bottom-0 z-50">
      {ITEMS.map(({ key, label, Icon }) => {
        const isActive = key === active
        return (
          <button
            key={key}
            onClick={() => onChange?.(key)}
            className="flex flex-col items-center gap-0.5 relative min-w-0 flex-1"
          >
            {/* Active underline */}
            {isActive && (
              <span className="absolute -top-2 left-1/2 -translate-x-1/2 w-6 h-[2px] bg-dw-pink rounded-full" />
            )}

            {/* Rewards gold badge */}
            {key === 'rewards' && (
              <span className="absolute top-0 right-3 w-1.5 h-1.5 bg-dw-gold rounded-full" />
            )}

            <Icon
              className={[
                'w-6 h-6 transition-colors',
                isActive ? 'text-dw-pink' : 'text-dw-text-3',
              ].join(' ')}
            />
            <span
              className={[
                'text-[10px] font-medium transition-colors',
                isActive ? 'text-dw-pink' : 'text-dw-text-3',
              ].join(' ')}
            >
              {label}
            </span>
          </button>
        )
      })}
    </nav>
  )
}
