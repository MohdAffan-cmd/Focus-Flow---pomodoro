type Mode = 'focus' | 'break' | 'long'

type ModeTabsProps = {
  mode: Mode
  onSelect: (mode: Mode) => void
}

function ModeTabs({ mode, onSelect }: ModeTabsProps) {
  return (
    <div className="mode-tabs" role="tablist" aria-label="Timer mode selection">
      <button
        role="tab"
        aria-selected={mode === 'focus'}
        aria-controls="timer-panel"
        className={mode === 'focus' ? 'active' : ''}
        onClick={() => onSelect('focus')}
      >
        Focus
      </button>
      <button
        role="tab"
        aria-selected={mode === 'break'}
        aria-controls="timer-panel"
        className={mode === 'break' ? 'active' : ''}
        onClick={() => onSelect('break')}
      >
        Short break
      </button>
      <button
        role="tab"
        aria-selected={mode === 'long'}
        aria-controls="timer-panel"
        className={mode === 'long' ? 'active' : ''}
        onClick={() => onSelect('long')}
      >
        Long break
      </button>
    </div>
  )
}

export default ModeTabs


