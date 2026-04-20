import { NavLink } from 'react-router-dom'

export default function Sidebar() {
  const navItems = [
    { path: '/', label: '聊天', icon: 'bubble.left.and.bubble.right' },
    { path: '/records', label: '数据记录', icon: 'chart.bar' },
  ]

  return (
    <div className="w-56 bg-[#F5F5F7] flex flex-col border-r border-[#E5E5E7] hidden md:flex">
      <div className="p-6">
        <h2 className="text-lg font-semibold text-[#1D1D1F] tracking-tight">健康助手</h2>
      </div>
      <nav className="flex-1 px-3">
        {navItems.map(({ path, label, icon }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl mb-1 transition-all duration-200 ${
                isActive
                  ? 'bg-white text-[#007AFF] shadow-sm font-medium'
                  : 'text-[#3D3D3F] hover:text-[#1D1D1F] hover:bg-white/50'
              }`
            }
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={getIconPath(icon)} />
            </svg>
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  )
}

function getIconPath(name) {
  const icons = {
    'bubble.left.and.bubble.right': 'M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z',
    'chart.bar': 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z',
  }
  return icons[name] || icons['bubble.left.and.bubble.right']
}
