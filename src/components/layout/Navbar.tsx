import { NavLink } from 'react-router'
import { cn } from '@/lib/cn'

const navItems = [
  { to: '/', label: 'Mixer', icon: '\u{1F3B6}' },
  { to: '/library', label: 'Library', icon: '\u{1F4DA}' },
  { to: '/saved', label: 'Saved', icon: '\u{1F4BE}' },
]

export function Navbar() {
  return (
    <nav className="fixed bottom-0 inset-x-0 z-50 bg-bg-surface/80 backdrop-blur-lg border-t border-border">
      <div className="flex items-center justify-around h-16 max-w-lg mx-auto">
        {navItems.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              cn(
                'flex flex-col items-center gap-0.5 px-4 py-2 rounded-xl transition-colors',
                isActive
                  ? 'text-accent'
                  : 'text-fg-faint hover:text-fg-muted',
              )
            }
          >
            <span className="text-xl">{item.icon}</span>
            <span className="text-xs font-medium">{item.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
