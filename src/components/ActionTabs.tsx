type ActionTabsProps = {
  isRunning: boolean
  onStart: () => void
  onPause: () => void
  onSkip: () => void
  onReset: () => void
}

function ActionTabs({ isRunning, onStart, onPause, onSkip, onReset }: ActionTabsProps) {
  return (
    <div className="action-tabs" role="group" aria-label="Timer controls">
      <button
        onClick={isRunning ? onPause : onStart}
        aria-label={isRunning ? 'Pause timer' : 'Start timer'}
        aria-pressed={isRunning}
      >
        {isRunning ? 'Pause' : 'Start'}
      </button>
      <button onClick={onSkip} aria-label="Skip to next session">
        Skip
      </button>
      <button onClick={onReset} aria-label="Reset timer">
        Reset
      </button>
    </div>
  )
}

export default ActionTabs


