import { useCallback, useEffect, useMemo, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import ModeTabs from './components/ModeTabs'
import TimerCard from './components/TimerCard'
import ActionTabs from './components/ActionTabs'
import FeatureCard from './components/FeatureCard'
import './App.css'

type Mode = 'focus' | 'break' | 'long'

const minutesToSeconds = (value: number) =>
  Math.max(1, Math.round(value) * 60)

const formatTime = (seconds: number) => {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
}

function App() {
  const focusMinutes = 50
  const breakMinutes = 10
  const longBreakMinutes = 20
  const logs = [
    { id: 1, startedAt: '21:05:33, Jul 28, Tue', ago: '', duration: '00:27 / 25 min.', notes: 'This is a test task' },
    { id: 2, startedAt: '21:06:05, Jul 28, Tue', ago: '(6 min 58 sec ago)', duration: '00:02 / 25 min.', notes: '' },
  ]
  const [mode, setMode] = useState<Mode>('focus')
  const [remaining, setRemaining] = useState(minutesToSeconds(focusMinutes))
  const [isRunning, setIsRunning] = useState(false)
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')

  const totalSeconds = useMemo(
    () => {
      if (mode === 'focus') return minutesToSeconds(focusMinutes)
      if (mode === 'break') return minutesToSeconds(breakMinutes)
      return minutesToSeconds(longBreakMinutes)
    },
    [mode, focusMinutes, breakMinutes, longBreakMinutes],
  )

  const progress = useMemo(
    () => Math.min(1, Math.max(0, 1 - remaining / totalSeconds)),
    [remaining, totalSeconds],
  )
  const arcDegrees = Math.min(180, Math.max(0, progress * 180))
  const label =
    mode === 'focus' ? 'Flow time' : mode === 'long' ? 'Long break' : 'Break time'

  useEffect(() => {
    if (!isRunning) return
    if (remaining <= 0) return

    const timer = window.setTimeout(
      () => setRemaining((current) => current - 1),
      1000,
    )

    return () => window.clearTimeout(timer)
  }, [isRunning, remaining])

  useEffect(() => {
    if (remaining > 0) return
    
    // Play notification sound when timer completes
    if (typeof window !== 'undefined') {
      try {
        // Create a simple beep sound using Web Audio API
        const AudioContext = window.AudioContext || (window as any).webkitAudioContext
        if (AudioContext) {
          const audioContext = new AudioContext()
          const oscillator = audioContext.createOscillator()
          const gainNode = audioContext.createGain()
          
          oscillator.connect(gainNode)
          gainNode.connect(audioContext.destination)
          
          oscillator.frequency.value = 800
          oscillator.type = 'sine'
          
          gainNode.gain.setValueAtTime(0.3, audioContext.currentTime)
          gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5)
          
          oscillator.start(audioContext.currentTime)
          oscillator.stop(audioContext.currentTime + 0.5)
        }
      } catch (error) {
        // Silently fail - audio is optional
        console.debug('Audio notification not available')
      }
      
      // Browser notification fallback (if permission granted)
      if ('Notification' in window && Notification.permission === 'granted') {
        try {
          new Notification('Timer Complete!', {
            body: mode === 'focus' ? 'Time for a break!' : 'Back to focus!',
            icon: '/vite.svg',
            tag: 'pomodoro-timer',
          })
        } catch (error) {
          // Silently fail
          console.debug('Notification not available')
        }
      }
    }
    
    setMode((prev) => {
      const next =
        prev === 'focus'
          ? 'break'
          : prev === 'break'
            ? 'focus'
            : 'focus'
      const nextTotal =
        next === 'focus'
          ? minutesToSeconds(focusMinutes)
          : next === 'break'
            ? minutesToSeconds(breakMinutes)
            : minutesToSeconds(longBreakMinutes)
      setRemaining(nextTotal)
      return next
    })
  }, [remaining, focusMinutes, breakMinutes, longBreakMinutes, mode])

  useEffect(() => {
    if (isRunning) return
    setRemaining(
      mode === 'focus'
        ? minutesToSeconds(focusMinutes)
        : mode === 'break'
          ? minutesToSeconds(breakMinutes)
          : minutesToSeconds(longBreakMinutes),
    )
  }, [focusMinutes, breakMinutes, longBreakMinutes, mode, isRunning])

  useEffect(() => {
    document.title = 'FocusFlow'
  }, [])

  const handleStart = useCallback(() => setIsRunning(true), [])
  const handlePause = useCallback(() => setIsRunning(false), [])

  const handleReset = useCallback(() => {
    setIsRunning(false)
    setMode('focus')
    setRemaining(minutesToSeconds(focusMinutes))
  }, [focusMinutes])

  const handleSkip = () => {
    setIsRunning(false)
    setMode((prev) => {
      const next =
        prev === 'focus'
          ? 'break'
          : prev === 'break'
            ? 'focus'
            : 'focus'
      const nextTotal =
        next === 'focus'
          ? minutesToSeconds(focusMinutes)
          : next === 'break'
            ? minutesToSeconds(breakMinutes)
            : minutesToSeconds(longBreakMinutes)
      setRemaining(nextTotal)
      return next
    })
  }

  const handleModeSelect = (next: Mode) => {
    setIsRunning(false)
    setMode(next)
    const nextTotal =
      next === 'focus'
        ? minutesToSeconds(focusMinutes)
        : next === 'break'
          ? minutesToSeconds(breakMinutes)
          : minutesToSeconds(longBreakMinutes)
    setRemaining(nextTotal)
  }

  const handleQuickFocus = () => {
    setMode('focus')
    setRemaining(minutesToSeconds(focusMinutes))
    setIsRunning(true)
  }

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  useEffect(() => {
    document.body.classList.toggle('light-mode', theme === 'light')
  }, [theme])

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      // Only handle if focus is on body (not in input fields)
      if (e.target !== document.body && (e.target as HTMLElement).tagName !== 'BUTTON') {
        return
      }
      
      // Spacebar to start/pause
      if (e.code === 'Space') {
        e.preventDefault()
        if (isRunning) handlePause()
        else handleStart()
      }
      // Escape to reset
      if (e.code === 'Escape') {
        e.preventDefault()
        handleReset()
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [isRunning, handleStart, handlePause, handleReset])

  return (
    <div className="page">
      <div className="ambient" aria-hidden />
      <div className="noise" aria-hidden />
      <div className="grid-overlay" aria-hidden />
      <Header onStartSession={handleQuickFocus} onToggleTheme={handleToggleTheme} theme={theme} />

      <Hero onStartFocus={handleQuickFocus} />

      <section className="timer-section" aria-labelledby="timer-heading">
        <h2 id="timer-heading" className="sr-only">Pomodoro Timer</h2>
        <div className="timer-logs-layout">
          <div className="timer-zone" role="tabpanel" id="timer-panel" aria-labelledby="timer-heading">
            <ModeTabs mode={mode} onSelect={handleModeSelect} />
            
            <TimerCard
              label={label}
              time={formatTime(remaining)}
              progressDeg={arcDegrees * 2}
            />

            <ActionTabs
              isRunning={isRunning}
              onStart={handleStart}
              onPause={handlePause}
              onSkip={handleSkip}
              onReset={handleReset}
            />
          </div>

          <div className="logs-card" role="region" aria-label="Session history">
            <div className="logs-actions">
              <button
                className="primary small"
                disabled
                aria-disabled="true"
                aria-label="Download session logs (coming soon)"
              >
                Download logs
              </button>
              <button
                className="ghost"
                disabled
                aria-disabled="true"
                aria-label="Delete all sessions (coming soon)"
              >
                Delete all sessions
              </button>
            </div>
            <div className="logs-table">
              <table role="table" aria-label="Session history table">
                <thead>
                  <tr>
                    <th scope="col">#</th>
                    <th scope="col">Started at</th>
                    <th scope="col">Duration</th>
                    <th scope="col">Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {logs.length > 0 ? (
                    logs.map((log) => (
                      <tr key={log.id}>
                        <td>{log.id}</td>
                        <td>
                          {log.startedAt}
                          {log.ago ? <div className="log-ago">{log.ago}</div> : null}
                        </td>
                        <td>{log.duration}</td>
                        <td>{log.notes || '—'}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={4} style={{ textAlign: 'center', color: 'var(--muted)' }}>
                        No sessions yet. Start a timer to see your history here.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
      </div>
      </section>

      <section className="feature-grid">
        <FeatureCard
          index="01"
          title="Structured sessions"
          description="Not just countdowns. Each day begins with guided focus slots, built to match your energy and goals."
        >
          <button className="pill-button" disabled aria-disabled="true">
            <span className="dot" />
            Start next focus block
          </button>
          <div className="flip">
            <p className="flip-label">Break time • 5 minutes</p>
            <div className="flip-digits">
              <div className="digit">04</div>
              <div className="digit">29</div>
            </div>
          </div>
        </FeatureCard>

        <FeatureCard
          index="02"
          title="Intentional breaks"
          description="Built-in pauses to breathe, stretch, or reflect. Because focus isn’t a sprint."
        >
          <button className="pill-button" disabled aria-disabled="true">
            <span className="dot" />
            Time to breathe. Back in 5 mins
          </button>
          <div className="mini-timer">
            <div className="mini-arc">
              <div className="mini-arc-fill" />
              <div className="mini-arc-track" />
            </div>
            <div className="mini-core">
              <p className="mini-label">Break</p>
              <p className="mini-time">2:32</p>
              <div className="mini-controls">
                <button aria-label="repeat" disabled aria-disabled="true">
                  ⟲
                </button>
                <button aria-label="pause" className="circle" disabled aria-disabled="true">
                  ❚❚
                </button>
                <button aria-label="skip" disabled aria-disabled="true">
                  ➜
                </button>
              </div>
            </div>
          </div>
        </FeatureCard>

        <FeatureCard
          index="03"
          title="Minimal distraction mode"
          description="No badges, no blinking — just clarity. Everything else gets out of your way."
        >
          <button className="pill-button" disabled aria-disabled="true">
            <span className="dot" />
            Flow time. Be focused for 45 min
          </button>
          <div className="mini-timer">
            <div className="mini-arc alt">
              <div className="mini-arc-fill alt" />
              <div className="mini-arc-track alt" />
            </div>
            <div className="mini-core">
              <p className="mini-label">Flow</p>
              <p className="mini-time">17:28</p>
              <div className="mini-controls">
                <button aria-label="pause" className="circle" disabled aria-disabled="true">
                  ❚❚
                </button>
              </div>
            </div>
          </div>
        </FeatureCard>

        <FeatureCard
          index="04"
          title="End-of-day reflections"
          description="Quick prompts that help you reflect on what mattered — and what’s next."
        >
          <div className="reflection">
            <input
              type="text"
              placeholder="What did you finish?"
              defaultValue="I’ve finished 3 out of 4 tasks for today. LFG!"
              readOnly
              aria-readonly="true"
            />
            <input type="text" placeholder="What drained your energy?" readOnly aria-readonly="true" />
            <input type="text" placeholder="What felt meaningful?" readOnly aria-readonly="true" />
            <button className="primary full" disabled aria-disabled="true">
              Save reflections
            </button>
          </div>
        </FeatureCard>
      </section>

      <footer className="footer">
        <div className="footer-left">
          <h4>Pomodoro by Affan</h4>
          <p>No cookies, no ads, no tracking — just focus.</p>
          <p className="footer-strong">
            Privacy: <span>Nothing stored locally. Refresh the page to reset all data.</span>
          </p>
         
        </div>
        <div className="footer-right">
          <p>
            Built with <span className="heart">💚</span> by Affan.
          </p>
          <p>Design and code by Affan.</p>
          <p>Open-source friendly — feel free to adapt.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
