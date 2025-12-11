type HeaderProps = {
  onStartSession: () => void
  onToggleTheme: () => void
  theme: 'dark' | 'light'
}

function Header({ onStartSession, onToggleTheme, theme }: HeaderProps) {
  return (
    <header className="nav">
      <div className="nav-left">
        <span className="logo-dot" />
        <span className="brand">FocusFlow</span>
      </div>
      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#how">How it works</a>
        <a href="#features">Features</a>
      </div>
      <div className="nav-actions">
        <button
          className="ghost"
          aria-label="Toggle theme"
          onClick={onToggleTheme}
          aria-pressed={theme === 'light'}
        >
          {theme === 'dark' ? 'Light mode' : 'Dark mode'}
        </button>
        <button className="primary small" onClick={onStartSession}>
          Start Session
        </button>
      </div>
    </header>
  )
}

export default Header

