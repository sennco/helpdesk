'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { getTickets } from '@/lib/store'
import { Ticket, Category, Priority } from '@/lib/types'
import { StatusBadge, PriorityBadge } from '@/components/Badge'
import StatsCard from '@/components/StatsCard'

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  })
}

function IconTicket() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
    </svg>
  )
}

function IconAlert() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="8" x2="12" y2="12" />
      <line x1="12" y1="16" x2="12.01" y2="16" />
    </svg>
  )
}

function IconClock() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  )
}

function IconCheck() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  )
}

const CATEGORY_COLORS: Record<Category, string> = {
  TI: 'var(--accent)',
  RH: 'var(--s-progresso)',
  Financeiro: 'var(--media)',
  Infraestrutura: 'var(--alta)',
  Comercial: '#34D399',
  Facilities: '#A78BFA',
  Outro: 'var(--text-muted)',
}

const PRIORITY_COLORS: Record<Priority, string> = {
  baixa: 'var(--baixa)',
  media: 'var(--media)',
  alta: 'var(--alta)',
  critica: 'var(--critica)',
}

const PRIORITY_LABELS: Record<Priority, string> = {
  baixa: 'Baixa',
  media: 'Média',
  alta: 'Alta',
  critica: 'Crítica',
}

export default function DashboardPage() {
  const [tickets, setTickets] = useState<Ticket[]>([])

  useEffect(() => {
    setTickets(getTickets())
  }, [])

  const total = tickets.length
  const abertos = tickets.filter((t) => t.status === 'aberto').length
  const emAndamento = tickets.filter((t) => t.status === 'em_andamento').length
  const resolvidos = tickets.filter((t) => t.status === 'resolvido').length

  const recent = [...tickets]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5)

  // Category breakdown
  const categoryCounts: Record<string, number> = {}
  tickets.forEach((t) => {
    categoryCounts[t.category] = (categoryCounts[t.category] || 0) + 1
  })
  const categoryEntries = Object.entries(categoryCounts).sort((a, b) => b[1] - a[1])
  const maxCat = categoryEntries[0]?.[1] || 1

  // Priority breakdown
  const priorityCounts: Record<string, number> = {}
  tickets.forEach((t) => {
    priorityCounts[t.priority] = (priorityCounts[t.priority] || 0) + 1
  })

  return (
    <div className="animate-fade-in page-padding" style={{ maxWidth: 'none' }}>
      {/* Header */}
      <div style={{ marginBottom: '2rem' }}>
        <h1
          className="font-syne"
          style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--text)', letterSpacing: '-0.02em' }}
        >
          Dashboard
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginTop: '4px' }}>
          Visão geral do sistema de chamados
        </p>
      </div>

      {/* Stats row */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '1rem',
          marginBottom: '2rem',
        }}
      >
        <StatsCard label="Total de Chamados" value={total} icon={<IconTicket />} />
        <StatsCard label="Abertos" value={abertos} accent="var(--s-aberto)" icon={<IconAlert />} />
        <StatsCard label="Em Andamento" value={emAndamento} accent="var(--s-progresso)" icon={<IconClock />} />
        <StatsCard label="Resolvidos" value={resolvidos} accent="var(--s-resolvido)" icon={<IconCheck />} />
      </div>

      {/* Two-column section */}
      <div style={{ display: 'grid', gridTemplateColumns: '60% 40%', gap: '1.5rem' }}>
        {/* Recent tickets */}
        <div className="card" style={{ overflow: 'hidden' }}>
          <div
            style={{
              padding: '1.25rem 1.5rem',
              borderBottom: '1px solid var(--border)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <h2
              className="font-syne"
              style={{ fontSize: '14px', fontWeight: 600, letterSpacing: '0.04em', color: 'var(--text)' }}
            >
              Chamados Recentes
            </h2>
            <Link
              href="/tickets"
              style={{
                fontSize: '12px',
                color: 'var(--accent)',
                transition: 'opacity 0.15s ease',
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.opacity = '0.7')}
              onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.opacity = '1')}
            >
              Ver todos →
            </Link>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border)' }}>
                  {['ID', 'Título', 'Categoria', 'Prioridade', 'Status', 'Data'].map((h) => (
                    <th
                      key={h}
                      style={{
                        padding: '10px 16px',
                        textAlign: 'left',
                        fontSize: '11px',
                        fontWeight: 600,
                        color: 'var(--text-muted)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.06em',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {recent.map((ticket) => (
                  <tr
                    key={ticket.id}
                    style={{
                      borderBottom: '1px solid var(--border)',
                      cursor: 'pointer',
                      transition: 'background 0.15s ease',
                    }}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLTableRowElement).style.background = 'var(--bg-elevated)')}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLTableRowElement).style.background = 'transparent')}
                    onClick={() => (window.location.href = `/tickets/${ticket.id}`)}
                  >
                    <td style={{ padding: '12px 16px' }}>
                      <span
                        className="font-mono"
                        style={{ fontSize: '11px', color: 'var(--accent)', whiteSpace: 'nowrap' }}
                      >
                        {ticket.id}
                      </span>
                    </td>
                    <td style={{ padding: '12px 16px', maxWidth: '180px' }}>
                      <span
                        style={{
                          fontSize: '13px',
                          color: 'var(--text)',
                          display: '-webkit-box',
                          WebkitLineClamp: 1,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                        }}
                      >
                        {ticket.title}
                      </span>
                    </td>
                    <td style={{ padding: '12px 16px' }}>
                      <span
                        style={{
                          fontSize: '12px',
                          color: CATEGORY_COLORS[ticket.category] || 'var(--text-muted)',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {ticket.category}
                      </span>
                    </td>
                    <td style={{ padding: '12px 16px' }}>
                      <PriorityBadge priority={ticket.priority} />
                    </td>
                    <td style={{ padding: '12px 16px' }}>
                      <StatusBadge status={ticket.status} />
                    </td>
                    <td style={{ padding: '12px 16px' }}>
                      <span
                        className="font-mono"
                        style={{ fontSize: '11px', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}
                      >
                        {formatDate(ticket.createdAt)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {/* By category */}
          <div className="card" style={{ padding: '1.25rem 1.5rem' }}>
            <h2
              className="font-syne"
              style={{ fontSize: '14px', fontWeight: 600, letterSpacing: '0.04em', color: 'var(--text)', marginBottom: '1rem' }}
            >
              Por Categoria
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {categoryEntries.map(([cat, count]) => (
                <div key={cat}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '4px',
                    }}
                  >
                    <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{cat}</span>
                    <span
                      className="font-mono"
                      style={{ fontSize: '11px', color: 'var(--text-subtle)', fontWeight: 500 }}
                    >
                      {count}
                    </span>
                  </div>
                  <div
                    style={{
                      height: '5px',
                      background: 'var(--bg-elevated)',
                      borderRadius: '3px',
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        height: '100%',
                        width: `${(count / maxCat) * 100}%`,
                        background: CATEGORY_COLORS[cat as Category] || 'var(--accent)',
                        borderRadius: '3px',
                        transition: 'width 0.3s ease',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* By priority */}
          <div className="card" style={{ padding: '1.25rem 1.5rem' }}>
            <h2
              className="font-syne"
              style={{ fontSize: '14px', fontWeight: 600, letterSpacing: '0.04em', color: 'var(--text)', marginBottom: '1rem' }}
            >
              Por Prioridade
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              {(['critica', 'alta', 'media', 'baixa'] as Priority[]).map((p) => {
                const count = priorityCounts[p] || 0
                return (
                  <div
                    key={p}
                    style={{
                      background: 'var(--bg-elevated)',
                      border: `1px solid ${PRIORITY_COLORS[p]}22`,
                      borderLeft: `3px solid ${PRIORITY_COLORS[p]}`,
                      borderRadius: '8px',
                      padding: '10px 12px',
                    }}
                  >
                    <div
                      className="font-syne"
                      style={{ fontSize: '1.25rem', fontWeight: 700, color: PRIORITY_COLORS[p] }}
                    >
                      {count}
                    </div>
                    <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
                      {PRIORITY_LABELS[p]}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
