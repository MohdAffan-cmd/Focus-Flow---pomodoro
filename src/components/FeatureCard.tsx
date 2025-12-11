import type { ReactNode } from 'react'

type FeatureCardProps = {
  index: string
  title: string
  description: string
  children: ReactNode
}

function FeatureCard({ index, title, description, children }: FeatureCardProps) {
  return (
    <article className="feature-card">
      <div className="card-head">
        <div>
          <p className="eyebrow">{index}</p>
          <h2>{title}</h2>
          <p className="card-copy">{description}</p>
        </div>
      </div>
      <div className="card-body">{children}</div>
    </article>
  )
}

export default FeatureCard

