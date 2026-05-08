import { Link, useLocation } from 'react-router-dom'
import { Sparkles, LayoutGrid, Video } from 'lucide-react'

const NAV_ITEMS = [
  { path: '/', label: '홈', icon: Sparkles },
  { path: '/generate', label: '4컷 생성', icon: LayoutGrid },
  { path: '/shorts', label: '쇼츠 스튜디오', icon: Video },
]

export default function Navigation() {
  const { pathname } = useLocation()

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 h-11 bg-brown/95 backdrop-blur-md flex items-center px-6">
      {/* Logo */}
      <Link to="/" className="flex items-center gap-2 mr-auto">
        <img src="/youyou_webtoon00.jpeg" alt="" className="w-6 h-6 object-contain" />
        <span className="text-white text-xs font-medium tracking-tight hidden sm:block">
          YouYou Nomad Studio
        </span>
      </Link>

      {/* Nav links */}
      <div className="flex items-center gap-1">
        {NAV_ITEMS.map(({ path, label, icon: Icon }) => {
          const active = pathname === path
          return (
            <Link
              key={path}
              to={path}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs transition-all duration-200 ${
                active
                  ? 'bg-rose-dust text-white font-medium'
                  : 'text-white/70 hover:text-white hover:bg-white/10'
              }`}
            >
              <Icon size={12} />
              <span className="hidden sm:inline">{label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
