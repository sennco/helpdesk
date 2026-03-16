'use client'

import { useEffect, useState, use } from 'react'
import { useRouter } from 'next/navigation'
import {
  getTicketById,
  updateTicketStatus,
  updateTicketPriority,
  addComment,
} from '@/lib/store'
import { Ticket, Status, Priority, HistoryEntry } from '@/lib/types'
import { StatusBadge, PriorityBadge } from '@/components/Badge'

function formatDateTime(iso: string): string {
  return new Date(iso).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  })
}

function timeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime()
  const minutes = Math.floor(diff / 60000)
  const hours = Math.floor(minutes / 60)
  const days = Math.floor(hours / 24)
  if (days > 0) return `há ${days} dia${days > 1 ? 's' : ''}`
  if (hours > 0) return `há ${hours} hora${hours > 1 ? 's' : ''}`
  if (minutes > 0) return `há ${minutes} minuto${minutes > 1 ? 's' : ''}`
  return 'agora mesmo'
}

const HISTORY_COLORS: Record<string, string> = {
  criado: 'var(--accent)',
  status: 'var(--s-progresso)',
  prioridade: 'var(--media)',
  comentario: 'var(--s-resolvido)',
  atribuido: 'var(--alta)',
}

const STATUS_LABELS: Record<Status, string> = {
  aberto: 'Aberto',
  em_andamento: 'Em Andamento',
  aguardando: 'Aguardando',
  resolvido: 'Resolvido',
  fechado: 'Fechado',
}

const PRIORITY_LABELS: Record<Priority, string> = {
  baixa: 'Baixa',
  media: 'Média',
  alta: 'Alta',
  critica: 'Crítica',
}

function HistoryIcon({ type }: { type: string }) {
  switch (type) {
    case 'criado':
      return (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
        </svg>
      )
    case 'status':
      return (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="17 1 21 5 17 9" /><path d="M3 11V9a4 4 0 014-4h14" />
          <polyline points="7 23 3 19 7 15" /><path d="M21 13v2a4 4 0 01-4 4H3" />
        </svg>
      )
    case 'prioridade':
      return (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 20V10" /><path d="M18 20V4" /><path d="M6 20v-4" />
        </svg>
      )
    case 'comentario':
      return (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
        </svg>
      )
    case 'atribuido':
      return (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      )
    default:
      return (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
        </svg>
      )
  }
}

function HistoryEntryComponent({ entry }: { entry: HistoryEntry }) {
  const color = HISTORY_COLORS[entry.type] || 'var(--text-muted)'
  const isComment = entry.type === 'comentario'

  return (
    <div style={{ display: 'flex', gap: '14px', paddingBottom: '20px', position: 'relative' }}>
      {/* Timeline dot */}
      <div style={{ flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div
          style={{
            width: '30px',
            height: '30px',
            borderRadius: '50%',
            background: `${color}18`,
            border: `1.5px solid ${color}44`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color,
            flexShrink: 0,
          }}
        >
          <HistoryIcon type={entry.type} />
        </div>
        <div
          style={{
            width: '1px',
            flex: 1,
            background: 'var(--border)',
            marginTop: '6px',
            minHeight: '16px',
          }}
        />
      </div>

      {/* Content */}
      <div style={{ flex: 1, paddingTop: '4px', paddingBottom: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text)' }}>{entry.author}</span>
          <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{timeAgo(entry.timestamp)}</span>
          <span style={{ fontSize: '11px', color: 'var(--text-subtle)' }} className="font-mono">
            · {formatDateTime(entry.timestamp)}
          </span>
        </div>

        {isComment ? (
          <div
            style={{
              background: 'var(--bg-elevated)',
              border: '1px solid var(--border)',
              borderLeft: `3px solid ${color}`,
              borderRadius: '8px',
              padding: '12px 14px',
              fontSize: '13px',
              color: 'var(--text)',
              lineHeight: '1.6',
              whiteSpace: 'pre-wrap',
            }}
          >
            {entry.message}
          </div>
        ) : (
          <div style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: '1.5' }}>
            {entry.message}
            {entry.oldValue && entry.newValue && entry.type === 'status' && (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', marginLeft: '8px' }}>
                <StatusBadge status={entry.oldValue as Status} />
                <span style={{ color: 'var(--text-subtle)' }}>→</span>
                <StatusBadge status={entry.newValue as Status} />
              </span>
            )}
            {entry.oldValue && entry.newValue && entry.type === 'prioridade' && (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', marginLeft: '8px' }}>
                <PriorityBadge priority={entry.oldValue as Priority} />
                <span style={{ color: 'var(--text-subtle)' }}>→</span>
                <PriorityBadge priority={entry.newValue as Priority} />
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default function TicketDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()
  const [ticket, setTicket] = useState<Ticket | null | undefined>(undefined)
  const [comment, setComment] = useState('')
  const [newStatus, setNewStatus] = useState<Status | ''>('')
  const [newPriority, setNewPriority] = useState<Priority | ''>('')
  const [commentError, setCommentError] = useState('')

  function reload() {
    const t = getTicketById(id)
    setTicket(t ?? null)
    if (t) {
      setNewStatus(t.status)
      setNewPriority(t.priority)
    }
  }

  useEffect(() => {
    reload()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])

  function handleStatusUpdate() {
    if (!newStatus || !ticket || newStatus === ticket.status) return
    updateTicketStatus(id, newStatus as Status, 'Agente de Suporte')
    reload()
  }

  function handlePriorityUpdate() {
    if (!newPriority || !ticket || newPriority === ticket.priority) return
    updateTicketPriority(id, newPriority as Priority, 'Agente de Suporte')
    reload()
  }

  function handleAddComment() {
    if (!comment.trim()) {
      setCommentError('O comentário não pode estar vazio')
      return
    }
    addComment(id, comment.trim(), 'Agente de Suporte')
    setComment('')
    setCommentError('')
    reload()
  }

  if (ticket === undefined) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '60vh', color: 'var(--text-muted)' }}>
        <div style={{ textAlign: 'center' }}>
          <div
            style={{
              width: '36px',
              height: '36px',
              border: '3px solid var(--border)',
              borderTopColor: 'var(--accent)',
              borderRadius: '50%',
              animation: 'spin 0.8s linear infinite',
              margin: '0 auto 16px',
            }}
          />
          Carregando...
        </div>
        <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
      </div>
    )
  }

  if (ticket === null) {
    return (
      <div className="page-padding animate-fade-in">
        <button
          onClick={() => router.back()}
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--text-muted)',
            cursor: 'pointer',
            fontSize: '13px',
            padding: '0',
            marginBottom: '2rem',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            transition: 'color 0.15s ease',
            fontFamily: 'var(--font-body)',
          }}
          onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.color = 'var(--text)')}
          onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.color = 'var(--text-muted)')}
        >
          ← Voltar
        </button>
        <div
          style={{
            textAlign: 'center',
            padding: '4rem 2rem',
            background: 'var(--bg-surface)',
            border: '1px solid var(--border)',
            borderRadius: '12px',
          }}
        >
          <svg
            width="48"
            height="48"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ color: 'var(--text-subtle)', margin: '0 auto 16px' }}
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          <h2 className="font-syne" style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text)', marginBottom: '8px' }}>
            Chamado não encontrado
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>
            O chamado <span className="font-mono" style={{ color: 'var(--accent)' }}>{id}</span> não existe ou foi removido.
          </p>
        </div>
      </div>
    )
  }

  const cardStyle = {
    background: 'var(--bg-surface)',
    border: '1px solid var(--border)',
    borderRadius: '12px',
    overflow: 'hidden',
    marginBottom: '1rem',
  }

  const cardHeaderStyle = {
    padding: '1rem 1.25rem',
    borderBottom: '1px solid var(--border)',
  }

  const infoRowStyle = {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '2px',
    padding: '10px 0',
    borderBottom: '1px solid var(--border)',
  }

  const infoLabelStyle = {
    fontSize: '11px',
    color: 'var(--text-muted)',
    fontWeight: 600,
    textTransform: 'uppercase' as const,
    letterSpacing: '0.06em',
  }

  const infoValueStyle = {
    fontSize: '13px',
    color: 'var(--text)',
  }

  return (
    <div className="animate-fade-in page-padding">
      {/* Back button */}
      <button
        onClick={() => router.back()}
        style={{
          background: 'none',
          border: 'none',
          color: 'var(--text-muted)',
          cursor: 'pointer',
          fontSize: '13px',
          padding: '0',
          marginBottom: '1.5rem',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          transition: 'color 0.15s ease',
          fontFamily: 'var(--font-body)',
        }}
        onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.color = 'var(--text)')}
        onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.color = 'var(--text-muted)')}
      >
        ← Voltar
      </button>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: '1.5rem', alignItems: 'start' }}>
        {/* Left column */}
        <div>
          {/* Ticket header */}
          <div style={{ marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px', flexWrap: 'wrap' }}>
              <span
                className="font-mono"
                style={{
                  fontSize: '14px',
                  color: 'var(--accent)',
                  background: 'var(--accent-dim)',
                  padding: '4px 10px',
                  borderRadius: '6px',
                  border: '1px solid var(--accent)33',
                }}
              >
                {ticket.id}
              </span>
              <StatusBadge status={ticket.status} />
              <PriorityBadge priority={ticket.priority} />
            </div>
            <h1
              className="font-syne"
              style={{
                fontSize: '1.5rem',
                fontWeight: 700,
                color: 'var(--text)',
                letterSpacing: '-0.02em',
                lineHeight: 1.3,
                marginBottom: '6px',
              }}
            >
              {ticket.title}
            </h1>
            <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
              Aberto por{' '}
              <span style={{ color: 'var(--text)' }}>{ticket.requesterName}</span>{' '}
              em <span className="font-mono">{formatDateTime(ticket.createdAt)}</span>
            </p>
          </div>

          {/* Description */}
          <div style={{ ...cardStyle, marginBottom: '1.5rem' }}>
            <div style={cardHeaderStyle}>
              <h2
                className="font-syne"
                style={{ fontSize: '13px', fontWeight: 600, letterSpacing: '0.04em', color: 'var(--text)' }}
              >
                Descrição
              </h2>
            </div>
            <div style={{ padding: '1.25rem' }}>
              <p
                style={{
                  fontSize: '14px',
                  color: 'var(--text)',
                  lineHeight: '1.7',
                  whiteSpace: 'pre-wrap',
                }}
              >
                {ticket.description}
              </p>
            </div>
          </div>

          {/* History timeline */}
          <div style={cardStyle}>
            <div style={cardHeaderStyle}>
              <h2
                className="font-syne"
                style={{ fontSize: '13px', fontWeight: 600, letterSpacing: '0.04em', color: 'var(--text)' }}
              >
                Histórico
                <span
                  className="font-mono"
                  style={{
                    marginLeft: '8px',
                    fontSize: '11px',
                    color: 'var(--text-muted)',
                    background: 'var(--bg-elevated)',
                    padding: '2px 7px',
                    borderRadius: '999px',
                    border: '1px solid var(--border)',
                  }}
                >
                  {ticket.history.length}
                </span>
              </h2>
            </div>
            <div style={{ padding: '1.25rem 1.5rem' }}>
              {ticket.history.map((entry) => (
                <HistoryEntryComponent key={entry.id} entry={entry} />
              ))}

              {/* Add comment */}
              <div
                style={{
                  marginTop: '8px',
                  paddingTop: '1.25rem',
                  borderTop: '1px solid var(--border)',
                }}
              >
                <label
                  style={{
                    display: 'block',
                    fontSize: '12px',
                    fontWeight: 600,
                    color: 'var(--text-muted)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    marginBottom: '8px',
                  }}
                >
                  Adicionar Comentário
                </label>
                <textarea
                  placeholder="Escreva um comentário ou atualização sobre este chamado..."
                  value={comment}
                  onChange={(e) => {
                    setComment(e.target.value)
                    if (commentError) setCommentError('')
                  }}
                  rows={4}
                  style={{
                    background: 'var(--bg-elevated)',
                    border: `1px solid ${commentError ? 'var(--critica)' : 'var(--border)'}`,
                    borderRadius: '8px',
                    color: 'var(--text)',
                    fontSize: '13px',
                    padding: '10px 14px',
                    outline: 'none',
                    width: '100%',
                    resize: 'vertical',
                    lineHeight: '1.6',
                    transition: 'border-color 0.15s ease, box-shadow 0.15s ease',
                    fontFamily: 'var(--font-body)',
                  }}
                  onFocus={(e) => {
                    if (!commentError) {
                      ;(e.currentTarget as HTMLTextAreaElement).style.borderColor = 'var(--accent)'
                      ;(e.currentTarget as HTMLTextAreaElement).style.boxShadow = '0 0 0 3px var(--accent-glow)'
                    }
                  }}
                  onBlur={(e) => {
                    if (!commentError) {
                      ;(e.currentTarget as HTMLTextAreaElement).style.borderColor = 'var(--border)'
                      ;(e.currentTarget as HTMLTextAreaElement).style.boxShadow = 'none'
                    }
                  }}
                />
                {commentError && (
                  <p style={{ fontSize: '12px', color: 'var(--critica)', marginTop: '6px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
                    </svg>
                    {commentError}
                  </p>
                )}
                <div style={{ marginTop: '10px', display: 'flex', justifyContent: 'flex-end' }}>
                  <button className="btn-primary" onClick={handleAddComment}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="22" y1="2" x2="11" y2="13" />
                      <polygon points="22 2 15 22 11 13 2 9 22 2" />
                    </svg>
                    Adicionar Comentário
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right sidebar */}
        <div>
          {/* Info card */}
          <div style={cardStyle}>
            <div style={cardHeaderStyle}>
              <h2
                className="font-syne"
                style={{ fontSize: '13px', fontWeight: 600, letterSpacing: '0.04em', color: 'var(--text)' }}
              >
                Informações
              </h2>
            </div>
            <div style={{ padding: '0 1.25rem 0.5rem' }}>
              <div style={infoRowStyle}>
                <span style={infoLabelStyle}>Solicitante</span>
                <span style={infoValueStyle}>{ticket.requesterName}</span>
                <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{ticket.requesterEmail}</span>
              </div>
              <div style={infoRowStyle}>
                <span style={infoLabelStyle}>Categoria</span>
                <span style={infoValueStyle}>{ticket.category}</span>
              </div>
              <div style={infoRowStyle}>
                <span style={infoLabelStyle}>Abertura</span>
                <span style={{ ...infoValueStyle }} className="font-mono">
                  {formatDate(ticket.createdAt)}
                </span>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{timeAgo(ticket.createdAt)}</span>
              </div>
              <div style={infoRowStyle}>
                <span style={infoLabelStyle}>Última Atualização</span>
                <span style={{ ...infoValueStyle }} className="font-mono">
                  {formatDate(ticket.updatedAt)}
                </span>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{timeAgo(ticket.updatedAt)}</span>
              </div>
              <div style={{ ...infoRowStyle, borderBottom: 'none' }}>
                <span style={infoLabelStyle}>Atribuído a</span>
                {ticket.assignedTo ? (
                  <span
                    style={{
                      ...infoValueStyle,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                    }}
                  >
                    <span
                      style={{
                        width: '22px',
                        height: '22px',
                        borderRadius: '50%',
                        background: 'var(--accent-dim)',
                        border: '1px solid var(--accent)44',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '10px',
                        color: 'var(--accent)',
                        fontWeight: 700,
                        flexShrink: 0,
                      }}
                    >
                      {ticket.assignedTo.charAt(0).toUpperCase()}
                    </span>
                    {ticket.assignedTo}
                  </span>
                ) : (
                  <span style={{ ...infoValueStyle, color: 'var(--text-muted)' }}>—</span>
                )}
              </div>
            </div>
          </div>

          {/* Status update card */}
          <div style={cardStyle}>
            <div style={cardHeaderStyle}>
              <h2
                className="font-syne"
                style={{ fontSize: '13px', fontWeight: 600, letterSpacing: '0.04em', color: 'var(--text)' }}
              >
                Alterar Status
              </h2>
            </div>
            <div style={{ padding: '1rem 1.25rem' }}>
              <div style={{ marginBottom: '10px' }}>
                <span style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>
                  Status atual
                </span>
                <StatusBadge status={ticket.status} />
              </div>
              <select
                value={newStatus}
                onChange={(e) => setNewStatus(e.target.value as Status)}
                style={{
                  background: 'var(--bg-elevated)',
                  border: '1px solid var(--border)',
                  borderRadius: '8px',
                  color: 'var(--text)',
                  fontSize: '13px',
                  padding: '9px 12px',
                  outline: 'none',
                  width: '100%',
                  marginBottom: '10px',
                  cursor: 'pointer',
                  fontFamily: 'var(--font-body)',
                }}
              >
                {(Object.keys(STATUS_LABELS) as Status[]).map((s) => (
                  <option key={s} value={s}>{STATUS_LABELS[s]}</option>
                ))}
              </select>
              <button
                className="btn-primary"
                onClick={handleStatusUpdate}
                disabled={!newStatus || newStatus === ticket.status}
                style={{
                  width: '100%',
                  justifyContent: 'center',
                  opacity: !newStatus || newStatus === ticket.status ? 0.5 : 1,
                  cursor: !newStatus || newStatus === ticket.status ? 'not-allowed' : 'pointer',
                }}
              >
                Atualizar Status
              </button>
            </div>
          </div>

          {/* Priority update card */}
          <div style={cardStyle}>
            <div style={cardHeaderStyle}>
              <h2
                className="font-syne"
                style={{ fontSize: '13px', fontWeight: 600, letterSpacing: '0.04em', color: 'var(--text)' }}
              >
                Alterar Prioridade
              </h2>
            </div>
            <div style={{ padding: '1rem 1.25rem' }}>
              <div style={{ marginBottom: '10px' }}>
                <span style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>
                  Prioridade atual
                </span>
                <PriorityBadge priority={ticket.priority} />
              </div>
              <select
                value={newPriority}
                onChange={(e) => setNewPriority(e.target.value as Priority)}
                style={{
                  background: 'var(--bg-elevated)',
                  border: '1px solid var(--border)',
                  borderRadius: '8px',
                  color: 'var(--text)',
                  fontSize: '13px',
                  padding: '9px 12px',
                  outline: 'none',
                  width: '100%',
                  marginBottom: '10px',
                  cursor: 'pointer',
                  fontFamily: 'var(--font-body)',
                }}
              >
                {(Object.keys(PRIORITY_LABELS) as Priority[]).map((p) => (
                  <option key={p} value={p}>{PRIORITY_LABELS[p]}</option>
                ))}
              </select>
              <button
                className="btn-primary"
                onClick={handlePriorityUpdate}
                disabled={!newPriority || newPriority === ticket.priority}
                style={{
                  width: '100%',
                  justifyContent: 'center',
                  opacity: !newPriority || newPriority === ticket.priority ? 0.5 : 1,
                  cursor: !newPriority || newPriority === ticket.priority ? 'not-allowed' : 'pointer',
                }}
              >
                Atualizar Prioridade
              </button>
            </div>
          </div>
        </div>
      </div>

      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}
