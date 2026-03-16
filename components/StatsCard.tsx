import { ReactNode } from 'react'

interface StatsCardProps {
  label: string
  value: number
  accent?: string
  icon: ReactNode
}

export default function StatsCard({ label, value, accent, icon }: StatsCardProps) {
  const accentColor = accent || 'var(--accent)'

  return (
    <div
      style={{
        background: 'var(--bg-surface)',
        border: '1px solid var(--border)',
        borderRadius: '12px',
        padding: '1.25rem 1.5rem',
        borderTop: `2px solid ${accentColor}`,
        display: 'flex',
        flexDirection: 'column',
        gap: '0.75rem',
        transition: 'border-color 0.15s ease, background 0.15s ease',
        cursor: 'default',
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLDivElement
        el.style.background = 'var(--bg-elevated)'
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLDivElement
        el.style.background = 'var(--bg-surface)'
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <span
          style={{
            fontSize: '12px',
            fontWeight: 500,
            color: 'var(--text-muted)',
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
          }}
        >
          {label}
        </span>
        <span
          style={{
            color: accentColor,
            opacity: 0.8,
            display: 'flex',
            alignItems: 'center',
          }}
        >
          {icon}
        </span>
      </div>
      <div
        className="font-syne"
        style={{
          fontSize: '2.25rem',
          fontWeight: 700,
          color: 'var(--text)',
          lineHeight: 1,
          letterSpacing: '-0.02em',
        }}
      >
        {value}
      </div>
    </div>
  )
}
