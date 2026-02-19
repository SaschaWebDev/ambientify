export function SettingsPage() {
  return (
    <div className="px-4 pt-6 space-y-5 max-w-3xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-fg-primary" style={{ fontFamily: "'Fraunces', serif", letterSpacing: '-0.02em' }}>
          Settings
        </h1>
        <p className="text-sm text-fg-muted mt-1" style={{ fontStyle: 'italic' }}>Customize your experience</p>
      </div>

      <div className="text-center py-16">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" className="mx-auto mb-3 opacity-30">
          <path
            d="M12 2C12 2 9.5 6 8 7.5C6.5 9 4 9 4 9L7 12C7 12 5 13 3 14L6 16C6 16 5 18 4 20L8 18C8 18 9 20 9.5 22L12 18L14.5 22C15 20 16 18 16 18L20 20C19 18 18 16 18 16L21 14C19 13 17 12 17 12L20 9C20 9 17.5 9 16 7.5C14.5 6 12 2 12 2Z"
            fill="#d97706"
          />
        </svg>
        <p className="text-fg-muted">Coming soon</p>
        <p className="text-fg-faint text-sm mt-1" style={{ fontStyle: 'italic' }}>
          Sleep timer, theme, and more
        </p>
      </div>
    </div>
  )
}
