import { Status, Priority } from '@/lib/types'

const statusConfig: Record<Status, { label: string; color: string; bg: string }> = {
  aberto: {
    label: 'Aberto',
    color: 'var(--s-aberto)',
    bg: 'var(--accent-dim)',
  },
  em_andamento: {
    label: 'Em Andamento',
    color: 'var(--s-progresso)',
    bg: 'rgba(37,99,235,0.1)',
  },
  aguardando: {
    label: 'Aguardando',
    color: 'var(--s-aguardando)',
    bg: 'rgba(217,119,6,0.1)',
  },
  resolvido: {
    label: 'Resolvido',
    color: 'var(--s-resolvido)',
    bg: 'rgba(5,150,105,0.1)',
  },
  fechado: {
    label: 'Fechado',
    color: 'var(--s-fechado)',
    bg: 'rgba(100,116,139,0.1)',
  },
}

const priorityConfig: Record<
  Priority,
  { label: string; color: string; bg: string; pulse?: boolean }
> = {
  baixa: {
    label: 'Baixa',
    color: 'var(--baixa)',
    bg: 'rgba(5,150,105,0.1)',
  },
  media: {
    label: 'Média',
    color: 'var(--media)',
    bg: 'rgba(217,119,6,0.1)',
  },
  alta: {
    label: 'Alta',
    color: 'var(--alta)',
    bg: 'rgba(234,88,12,0.1)',
  },
  critica: {
    label: 'Crítica',
    color: 'var(--critica)',
    bg: 'rgba(220,38,38,0.1)',
    pulse: true,
  },
}

export function StatusBadge({ status }: { status: Status }) {
  const cfg = statusConfig[status]
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '5px',
        padding: '3px 9px',
        borderRadius: '999px',
        fontSize: '11px',
        fontWeight: 600,
        letterSpacing: '0.02em',
        color: cfg.color,
        background: cfg.bg,
        whiteSpace: 'nowrap',
      }}
    >
      <span
        style={{
          width: '5px',
          height: '5px',
          borderRadius: '50%',
          background: cfg.color,
          flexShrink: 0,
        }}
      />
      {cfg.label}
    </span>
  )
}

export function PriorityBadge({ priority }: { priority: Priority }) {
  const cfg = priorityConfig[priority]
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '5px',
        padding: '3px 9px',
        borderRadius: '999px',
        fontSize: '11px',
        fontWeight: 600,
        letterSpacing: '0.02em',
        color: cfg.color,
        background: cfg.bg,
        whiteSpace: 'nowrap',
      }}
    >
      <span
        style={{
          width: '5px',
          height: '5px',
          borderRadius: '50%',
          background: cfg.color,
          flexShrink: 0,
          animation: cfg.pulse ? 'pulse-dot 1.5s ease-in-out infinite' : undefined,
        }}
      />
      {cfg.label}
    </span>
  )
}
