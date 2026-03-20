/**
 * DramaWave mock data
 * Poster colors simulate real cover art using gradient swatches.
 */

export const HERO_SLIDES = [
  {
    id: 'h1',
    title: 'Move Aside! I\'m the Final Boss',
    badge: 'R EXCLUSIVE',
    tags: ['Flash Marriage', 'Hidden Identity'],
    gradient: 'from-purple-900 via-pink-900 to-black',
    accentColor: '#9333EA',
    episodes: 40,
  },
  {
    id: 'h2',
    title: 'Open Your Eyes, My Billionaire',
    badge: 'TOP 1',
    tags: ['Romance', 'CEO'],
    gradient: 'from-blue-900 via-indigo-900 to-black',
    accentColor: '#3B82F6',
    episodes: 60,
  },
  {
    id: 'h3',
    title: 'The Hidden Princess',
    badge: 'NEW',
    tags: ['Historical', 'Revenge'],
    gradient: 'from-rose-900 via-red-900 to-black',
    accentColor: '#E11D48',
    episodes: 80,
  },
  {
    id: 'h4',
    title: 'My Sweet Bodyguard',
    badge: 'HOT',
    tags: ['Action', 'Romance'],
    gradient: 'from-amber-900 via-orange-900 to-black',
    accentColor: '#D97706',
    episodes: 35,
  },
  {
    id: 'h5',
    title: 'Love in Shanghai 1943',
    badge: 'ORIGINAL',
    tags: ['Period', 'War Romance'],
    gradient: 'from-teal-900 via-cyan-900 to-black',
    accentColor: '#0D9488',
    episodes: 50,
  },
]

export const ALL_TOO_LATE = [
  { id: 'a1', title: 'Kiss Me', views: '88M', gradient: 'from-pink-800 to-purple-900', locked: false },
  { id: 'a2', title: 'Mommy\'s Boy', views: '64M', gradient: 'from-blue-800 to-indigo-900', locked: false },
  { id: 'a3', title: 'Take Me Home', views: '9M', gradient: 'from-green-800 to-teal-900', locked: false },
  { id: 'a4', title: 'Sweet Lies', views: '31M', gradient: 'from-orange-800 to-red-900', locked: true },
  { id: 'a5', title: 'Last Dance', views: '17M', gradient: 'from-violet-800 to-pink-900', locked: true },
]

export const ORIGINALS = [
  { id: 'o1', title: 'Blood Throne', gradient: 'from-red-900 to-black', locked: false },
  { id: 'o2', title: 'Glass Heart', gradient: 'from-cyan-900 to-blue-900', locked: false },
  { id: 'o3', title: 'Storm Protocol', gradient: 'from-slate-800 to-gray-900', locked: true },
  { id: 'o4', title: 'Jade Empire', gradient: 'from-emerald-900 to-teal-900', locked: false },
  { id: 'o5', title: 'Night Caller', gradient: 'from-purple-900 to-black', locked: true },
]

export const COMING_SOON = [
  { id: 'c1', date: 'Apr 19', title: 'Forbidden Love', gradient: 'from-rose-900 to-black' },
  { id: 'c2', date: 'Apr 20', title: 'Dragon & Phoenix', gradient: 'from-amber-900 to-orange-900' },
  { id: 'c3', date: 'Apr 23', title: 'Second Chance', gradient: 'from-indigo-900 to-purple-900' },
]

export const TABS = ['POPULAR', 'ORIGINAL', 'ASIAN', 'MOVIE']

export const TAB_ITEMS = [
  { key: 'home',   label: 'Home' },
  { key: 'foryou', label: 'For You' },
  { key: 'mylist', label: 'MyList' },
  { key: 'rewards',label: 'Rewards' },
  { key: 'profile',label: 'Profile' },
]
