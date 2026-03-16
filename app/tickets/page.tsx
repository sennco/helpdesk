'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { getTickets } from '@/lib/store'
import { Ticket, Status, Category, Priority } from '@/lib/types'
import { StatusBadge, PriorityBadge } from '@/components/Badge'

type SortKey = 'id' | 'title' | 'category' | 'priority' | 'status' | 'requesterName' | 'createdAt'
type SortDir = 'asc' | 'desc'

const PRIORITY_ORDER: Record<Priority, number> = { critica: 0, alta: 1, media: 2, baixa: 3 }
const STATUS_ORDER: Record<Status, number> = {
  aberto: 0,
  em_andamento: 1,
  aguardando: 2,
  resolvido: 3,
  fechado: 4,
}

const PRIORITY_BORDER: Record<Priority, string> = {
  critica: 'var(--critica)',
  alta: 'var(--alta)',
  media: 'var(--media)',
  baixa: 'var(--baixa)',
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  })
}

function SortIcon({ active, dir }: { active: boolean; dir: SortDir }) {
  return (
    <svg
      width="10"
      height="10"
      viewBox="0 0 10 10"
      fill="none"
      style={{ opacity: active ? 1 : 0.3, marginLeft: '4px', flexShrink: 0 }}
    >
      {dir === 'asc' || !active ? (
        <path d="M5 2L8.5 7H1.5L5 2Z" fill="currentColor" />
      ) : (
        <path d="M5 8L1.5 3H8.5L5 8Z" fill="currentColor" />
      )}
    </svg>
  )
}

export default function TicketsPage() {
  const [tickets, setTickets] = useState<Ticket[]>([])
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('')
  const [categoryFilter, setCategoryFilter] = useState<string>('')
  const [priorityFilter, setPriorityFilter] = useState<string>('')
  const [sortKey, setSortKey] = useState<SortKey>('createdAt')
  const [sortDir, setSortDir] = useState<SortDir>('desc')

  useEffect(() => {
    setTickets(getTickets())
  }, [])

  function handleSort(key: SortKey) {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortKey(key)
      setSortDir('asc')
    }
  }

  const filtered = tickets
    .filter((t) => {
      const q = search.toLowerCase()
      if (q && !t.title.toLowerCase().includes(q) && !t.id.toLowerCase().includes(q) && !t.requesterName.toLowerCase().includes(q)) return false
      if (statusFilter && t.status !== statusFilter) return false
      if (categoryFilter && t.category !== categoryFilter) return false
      if (priorityFilter && t.priority !== priorityFilter) return false
      return true
    })
    .sort((a, b) => {
      let cmp = 0
      switch (sortKey) {
        case 'id':
          cmp = a.id.localeCompare(b.id)
          break
        case 'title':
          cmp = a.title.localeCompare(b.title)
          break
        case 'category':
          cmp = a.category.localeCompare(b.category)
          break
        case 'priority':
          cmp = PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority]
          break
        case 'status':
          cmp = STATUS_ORDER[a.status] - STATUS_ORDER[b.status]
          break
        case 'requesterName':
          cmp = a.requesterName.localeCompare(b.requesterName)
          break
        case 'createdAt':
          cmp = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
          break
      }
      return sortDir === 'asc' ? cmp : -cmp
    })

  const colStyle = (key: SortKey) => ({
    padding: '10px 16px',
    textAlign: 'left' as const,
    fontSize: '11px',
    fontWeight: 600 as const,
    color: sortKey === key ? 'var(--accent)' : 'var(--text-muted)',
    textTransform: 'uppercase' as const,
    letterSpacing: '0.06em',
    whiteSpace: 'nowrap' as const,
    cursor: 'pointer',
    userSelect: 'none' as const,
    transition: 'color 0.15s ease',
    verticalAlign: 'middle' as const,
  })

  const inputStyle = {
    background: 'var(--bg-elevated)',
    border: '1px solid var(--border)',
    borderRadius: '8px',
    color: 'var(--text)',
    fontSize: '13px',
    padding: '9px 14px',
    outline: 'none',
    transition: 'border-color 0.15s ease, box-shadow 0.15s ease',
    width: 'auto',
  }

  return (
    <div className="animate-fade-in page-padding">
      {/* Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '1.75rem',
        }}
      >
        <div>
          <h1
            className="font-syne"
            style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--text)', letterSpacing: '-0.02em' }}
          >
            Chamados
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginTop: '4px' }}>
            {filtered.length} chamado{filtered.length !== 1 ? 's' : ''} encontrado{filtered.length !== 1 ? 's' : ''}
          </p>
        </div>
        <Link href="/tickets/new" className="btn-primary">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Novo Chamado
        </Link>
      </div>

      {/* Filter bar */}
      <div
        className="card"
        style={{
          padding: '1rem 1.25rem',
          marginBottom: '1.5rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          flexWrap: 'wrap',
        }}
      >
        <div style={{ position: 'relative', flex: '1', minWidth: '200px' }}>
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{
              position: 'absolute',
              left: '12px',
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--text-muted)',
              pointerEvents: 'none',
            }}
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            placeholder="Buscar por título, ID ou solicitante..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ ...inputStyle, paddingLeft: '36px', width: '100%' }}
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          style={inputStyle}
        >
          <option value="">Todos os status</option>
          <option value="aberto">Aberto</option>
          <option value="em_andamento">Em Andamento</option>
          <option value="aguardando">Aguardando</option>
          <option value="resolvido">Resolvido</option>
          <option value="fechado">Fechado</option>
        </select>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          style={inputStyle}
        >
          <option value="">Todas as categorias</option>
          <option value="TI">TI</option>
          <option value="RH">RH</option>
          <option value="Financeiro">Financeiro</option>
          <option value="Infraestrutura">Infraestrutura</option>
          <option value="Comercial">Comercial</option>
          <option value="Facilities">Facilities</option>
          <option value="Outro">Outro</option>
        </select>

        <select
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value)}
          style={inputStyle}
        >
          <option value="">Todas as prioridades</option>
          <option value="critica">Crítica</option>
          <option value="alta">Alta</option>
          <option value="media">Média</option>
          <option value="baixa">Baixa</option>
        </select>
      </div>

      {/* Table */}
      <div className="card" style={{ overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border)' }}>
                <th style={colStyle('id')} onClick={() => handleSort('id')}>
                  <span style={{ display: 'inline-flex', alignItems: 'center' }}>
                    ID <SortIcon active={sortKey === 'id'} dir={sortDir} />
                  </span>
                </th>
                <th style={colStyle('title')} onClick={() => handleSort('title')}>
                  <span style={{ display: 'inline-flex', alignItems: 'center' }}>
                    Título <SortIcon active={sortKey === 'title'} dir={sortDir} />
                  </span>
                </th>
                <th style={colStyle('category')} onClick={() => handleSort('category')}>
                  <span style={{ display: 'inline-flex', alignItems: 'center' }}>
                    Categoria <SortIcon active={sortKey === 'category'} dir={sortDir} />
                  </span>
                </th>
                <th style={colStyle('priority')} onClick={() => handleSort('priority')}>
                  <span style={{ display: 'inline-flex', alignItems: 'center' }}>
                    Prioridade <SortIcon active={sortKey === 'priority'} dir={sortDir} />
                  </span>
                </th>
                <th style={colStyle('status')} onClick={() => handleSort('status')}>
                  <span style={{ display: 'inline-flex', alignItems: 'center' }}>
                    Status <SortIcon active={sortKey === 'status'} dir={sortDir} />
                  </span>
                </th>
                <th style={colStyle('requesterName')} onClick={() => handleSort('requesterName')}>
                  <span style={{ display: 'inline-flex', alignItems: 'center' }}>
                    Solicitante <SortIcon active={sortKey === 'requesterName'} dir={sortDir} />
                  </span>
                </th>
                <th style={colStyle('createdAt')} onClick={() => handleSort('createdAt')}>
                  <span style={{ display: 'inline-flex', alignItems: 'center' }}>
                    Abertura <SortIcon active={sortKey === 'createdAt'} dir={sortDir} />
                  </span>
                </th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    style={{
                      padding: '3rem',
                      textAlign: 'center',
                      color: 'var(--text-muted)',
                      fontSize: '14px',
                    }}
                  >
                    <div style={{ marginBottom: '8px' }}>
                      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" style={{ margin: '0 auto 12px', opacity: 0.3 }}>
                        <circle cx="11" cy="11" r="8" />
                        <line x1="21" y1="21" x2="16.65" y2="16.65" />
                      </svg>
                    </div>
                    Nenhum chamado encontrado com os filtros aplicados.
                  </td>
                </tr>
              ) : (
                filtered.map((ticket) => (
                  <tr
                    key={ticket.id}
                    style={{
                      borderBottom: '1px solid var(--border)',
                      borderLeft: `3px solid ${PRIORITY_BORDER[ticket.priority]}`,
                      cursor: 'pointer',
                      transition: 'background 0.15s ease',
                    }}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLTableRowElement).style.background = 'var(--bg-elevated)')}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLTableRowElement).style.background = 'transparent')}
                    onClick={() => (window.location.href = `/tickets/${ticket.id}`)}
                  >
                    <td style={{ padding: '13px 16px' }}>
                      <span
                        className="font-mono"
                        style={{ fontSize: '11px', color: 'var(--accent)', whiteSpace: 'nowrap' }}
                      >
                        {ticket.id}
                      </span>
                    </td>
                    <td style={{ padding: '13px 16px', maxWidth: '280px' }}>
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
                    <td style={{ padding: '13px 16px' }}>
                      <span style={{ fontSize: '12px', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                        {ticket.category}
                      </span>
                    </td>
                    <td style={{ padding: '13px 16px' }}>
                      <PriorityBadge priority={ticket.priority} />
                    </td>
                    <td style={{ padding: '13px 16px' }}>
                      <StatusBadge status={ticket.status} />
                    </td>
                    <td style={{ padding: '13px 16px' }}>
                      <div>
                        <div style={{ fontSize: '13px', color: 'var(--text)' }}>{ticket.requesterName}</div>
                        <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{ticket.requesterEmail}</div>
                      </div>
                    </td>
                    <td style={{ padding: '13px 16px' }}>
                      <span
                        className="font-mono"
                        style={{ fontSize: '11px', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}
                      >
                        {formatDate(ticket.createdAt)}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
