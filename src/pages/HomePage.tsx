function getGreeting(): string {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good morning'
  if (hour < 18) return 'Good afternoon'
  return 'Good evening'
}

export function HomePage() {
  return (
    <div className="px-4 pt-6 space-y-5 max-w-3xl mx-auto">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-fg-primary" style={{ fontFamily: "'Fraunces', serif", letterSpacing: '-0.02em' }}>
            {getGreeting()}
          </h1>
          <p className="text-sm text-fg-muted mt-1" style={{ fontStyle: 'italic' }}>What would you like to hear?</p>
        </div>
        {/* Search icon (UI-only placeholder) */}
        <button className="p-2 rounded-full text-fg-faint hover:text-fg-muted hover:bg-bg-elevated transition-colors">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </button>
      </div>
    </div>
  )
}
