import { useState } from 'react'
import StatusBar      from './components/StatusBar'
import SearchBar      from './components/SearchBar'
import CategoryTabs   from './components/CategoryTabs'
import HeroCarousel   from './components/HeroCarousel'
import SectionRow     from './components/SectionRow'
import ContinueWatching from './components/ContinueWatching'
import TabBar         from './components/TabBar'

import { HERO_SLIDES, ALL_TOO_LATE, ORIGINALS, COMING_SOON, TABS } from './data/mockData'

/**
 * App — DramaWave homepage shell.
 *
 * Layout (top → bottom):
 *   StatusBar (transparent absolute overlay)
 *   SearchBar
 *   CategoryTabs
 *   HeroCarousel (full-width, ~50% screen height)
 *   [Scroll feed]
 *     SectionRow: All-Too-Late
 *     SectionRow: Original
 *     SectionRow: Coming Soon (locked, date labels)
 *   ContinueWatching
 *   [spacer]
 *   TabBar (sticky bottom)
 */
export default function App() {
  const [activeTab, setActiveTab]   = useState('POPULAR')
  const [activeNav, setActiveNav]   = useState('home')

  return (
    /*
     * Outer shell: max-width 430 px (iPhone 14 Pro width) centred on desktop,
     * full height with overflow hidden so the sticky tab-bar works correctly.
     */
    <div className="relative bg-dw-black min-h-screen w-full max-w-[430px] mx-auto flex flex-col overflow-hidden">

      {/* ── Status bar (absolute so hero slides bleed under it) ── */}
      <StatusBar />

      {/* ── Scrollable content area ── */}
      <div className="flex-1 overflow-y-auto no-scrollbar" style={{ paddingTop: '2.25rem' }}>

        {/* Search */}
        <SearchBar />

        {/* Category tabs */}
        <CategoryTabs tabs={TABS} active={activeTab} onChange={setActiveTab} />

        {/* Hero carousel — no horizontal padding, bleeds to edges */}
        <HeroCarousel slides={HERO_SLIDES} />

        {/* ── Section: All-Too-Late ── */}
        <SectionRow
          title="All-Too-Late"
          items={ALL_TOO_LATE}
          showMore
        />

        {/* ── Section: Original ── */}
        <SectionRow
          title="Original"
          items={ORIGINALS}
          showMore
        />

        {/* ── Section: Coming Soon ── */}
        <SectionRow
          title="Coming Soon"
          items={COMING_SOON}
          showDate
        />

        {/* ── Continue watching strip ── */}
        <ContinueWatching />

        {/* Bottom padding so last content isn't hidden behind TabBar */}
        <div className="h-6" />
      </div>

      {/* ── Tab bar (sticky bottom) ── */}
      <TabBar active={activeNav} onChange={setActiveNav} />
    </div>
  )
}
