/**
 * StatusBar — transparent overlay at the top of the screen.
 * Shows time, signal dots, WiFi, battery.
 */
export default function StatusBar() {
  return (
    <div className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between px-5 pt-3 pb-1 pointer-events-none">
      {/* Time */}
      <span className="text-white text-sm font-semibold tracking-tight">09:01</span>

      {/* Right cluster */}
      <div className="flex items-center gap-1.5">
        {/* Signal dots */}
        <div className="flex items-end gap-[2px]">
          <span className="w-[3px] h-[5px] bg-white rounded-sm opacity-60" />
          <span className="w-[3px] h-[7px] bg-white rounded-sm opacity-80" />
          <span className="w-[3px] h-[9px] bg-white rounded-sm" />
        </div>

        {/* WiFi */}
        <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="currentColor">
          <path d="M1.5 8.5a17 17 0 0121 0M5 13a11 11 0 0114 0M8.5 17.5a6 6 0 017 0M12 21.5a1 1 0 110-2 1 1 0 010 2z" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round"/>
        </svg>

        {/* Battery */}
        <div className="flex items-center gap-0.5">
          <span className="text-white text-xs">88%</span>
          <div className="relative w-6 h-3 border border-white/60 rounded-sm ml-0.5">
            <div className="absolute inset-[1px] right-1 bg-white rounded-sm" />
            <div className="absolute -right-[3px] top-[3px] w-[2px] h-[6px] bg-white/50 rounded-r-sm" />
          </div>
        </div>
      </div>
    </div>
  )
}
