interface HeaderProps {
  openCount: number
}

export function Header({ openCount }: HeaderProps) {
  const countLabel = `${openCount} ${openCount === 1 ? 'task' : 'tasks'} open`

  return (
    <header className="app-header">
      <div className="brand">
        <span className="brand-mark" aria-hidden="true">
          ✓
        </span>
        <div>
          <h1 className="brand-title">TaskFlow</h1>
          <p className="brand-subtitle">Simple daily task tracker</p>
        </div>
      </div>

      <div
        className={`open-count ${openCount > 0 ? 'open-count--active' : ''}`}
        aria-live="polite"
      >
        {countLabel}
      </div>
    </header>
  )
}
