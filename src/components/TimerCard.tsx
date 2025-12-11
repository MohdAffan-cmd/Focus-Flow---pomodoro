type TimerCardProps = {
  label: string
  time: string
  progressDeg: number
}

function TimerCard({ label, time, progressDeg }: TimerCardProps) {
  const progressPercent = Math.round((progressDeg / 360) * 100)
  
  return (
    <div className="timer-card-glass" role="region" aria-label="Pomodoro timer">
      <p className="label" aria-live="polite">{label}</p>
      <div className="timer-ring" role="timer" aria-valuenow={progressPercent} aria-valuemin={0} aria-valuemax={100}>
        <div
          className="ring-progress"
          style={{ '--progress-deg': `${progressDeg}deg` } as React.CSSProperties}
          aria-hidden="true"
        />
        <div className="ring-inner">
          <p className="time" aria-live="polite" aria-atomic="true">{time}</p>
        </div>
      </div>
      <p className="tagline">Stay in flow. No distractions.</p>
    </div>
  )
}

export default TimerCard

