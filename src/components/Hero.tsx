type HeroProps = {
  onStartFocus: () => void
}

function Hero({ onStartFocus }: HeroProps) {
  return (
    <main className="hero">
      <h1>
        Noise off. Focus on.
        <br />
        Time doesn’t rush here.
      </h1>
      <p className="subhead">
        A minimal tool for deep focus and better rhythm.
        <br />
        Not just another timer — a space to reset, breathe and move with
        intention.
      </p>
      <div className="cta-row">
        <button className="primary" onClick={onStartFocus}>
          Start a Focus Session
        </button>
      </div>
    </main>
  )
}

export default Hero


