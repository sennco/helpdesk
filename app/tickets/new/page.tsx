'use client'

import { useState, FormEvent, ReactElement } from 'react'
import { useRouter } from 'next/navigation'
import { createTicket } from '@/lib/store'
import { Category, Priority } from '@/lib/types'

interface FormErrors {
  requesterName?: string
  requesterEmail?: string
  category?: string
  priority?: string
  title?: string
  description?: string
}

const CATEGORIES: { value: Category; label: string; icon: ReactElement; description: string }[] = [
  {
    value: 'TI',
    label: 'TI',
    description: 'Suporte técnico e sistemas',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
  },
  {
    value: 'RH',
    label: 'RH',
    description: 'Recursos humanos',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 00-3-3.87" />
        <path d="M16 3.13a4 4 0 010 7.75" />
      </svg>
    ),
  },
  {
    value: 'Financeiro',
    label: 'Financeiro',
    description: 'Finanças e contabilidade',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="1" x2="12" y2="23" />
        <path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
      </svg>
    ),
  },
  {
    value: 'Infraestrutura',
    label: 'Infraestrutura',
    description: 'Redes e servidores',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="8" rx="2" />
        <rect x="2" y="14" width="20" height="8" rx="2" />
        <line x1="6" y1="6" x2="6.01" y2="6" />
        <line x1="6" y1="18" x2="6.01" y2="18" />
      </svg>
    ),
  },
  {
    value: 'Comercial',
    label: 'Comercial',
    description: 'Vendas e atendimento',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16" />
      </svg>
    ),
  },
  {
    value: 'Facilities',
    label: 'Facilities',
    description: 'Manutenção e instalações',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" />
      </svg>
    ),
  },
  {
    value: 'Outro',
    label: 'Outro',
    description: 'Outras solicitações',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
  },
]

const PRIORITIES: {
  value: Priority
  label: string
  description: string
  color: string
  bg: string
}[] = [
  {
    value: 'baixa',
    label: 'Baixa',
    description: 'Pode aguardar',
    color: 'var(--baixa)',
    bg: 'rgba(34,197,94,0.08)',
  },
  {
    value: 'media',
    label: 'Média',
    description: 'Atendimento normal',
    color: 'var(--media)',
    bg: 'rgba(245,158,11,0.08)',
  },
  {
    value: 'alta',
    label: 'Alta',
    description: 'Atendimento prioritário',
    color: 'var(--alta)',
    bg: 'rgba(249,115,22,0.08)',
  },
  {
    value: 'critica',
    label: 'Crítica',
    description: 'Impacto imediato',
    color: 'var(--critica)',
    bg: 'rgba(239,68,68,0.08)',
  },
]

export default function NewTicketPage() {
  const router = useRouter()
  const [requesterName, setRequesterName] = useState('')
  const [requesterEmail, setRequesterEmail] = useState('')
  const [category, setCategory] = useState<Category | ''>('')
  const [priority, setPriority] = useState<Priority | ''>('')
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitting, setSubmitting] = useState(false)

  function validate(): boolean {
    const newErrors: FormErrors = {}
    if (!requesterName.trim()) newErrors.requesterName = 'Nome é obrigatório'
    if (!requesterEmail.trim()) {
      newErrors.requesterEmail = 'E-mail é obrigatório'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(requesterEmail)) {
      newErrors.requesterEmail = 'E-mail inválido'
    }
    if (!category) newErrors.category = 'Selecione uma categoria'
    if (!priority) newErrors.priority = 'Selecione uma prioridade'
    if (!title.trim()) newErrors.title = 'Título é obrigatório'
    if (title.trim().length < 10) newErrors.title = 'Título deve ter pelo menos 10 caracteres'
    if (!description.trim()) newErrors.description = 'Descrição é obrigatória'
    if (description.trim().length < 20) newErrors.description = 'Descrição deve ter pelo menos 20 caracteres'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!validate()) return
    setSubmitting(true)
    try {
      const ticket = createTicket({
        title: title.trim(),
        description: description.trim(),
        category: category as Category,
        priority: priority as Priority,
        requesterName: requesterName.trim(),
        requesterEmail: requesterEmail.trim(),
      })
      router.push(`/tickets/${ticket.id}`)
    } catch {
      setSubmitting(false)
    }
  }

  const sectionStyle = {
    background: 'var(--bg-surface)',
    border: '1px solid var(--border)',
    borderRadius: '12px',
    overflow: 'hidden',
    marginBottom: '1.5rem',
  }

  const sectionHeaderStyle = {
    padding: '1rem 1.5rem',
    borderBottom: '1px solid var(--border)',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  }

  const sectionBodyStyle = {
    padding: '1.5rem',
  }

  const labelStyle = {
    display: 'block',
    fontSize: '12px',
    fontWeight: 600,
    color: 'var(--text-muted)',
    textTransform: 'uppercase' as const,
    letterSpacing: '0.06em',
    marginBottom: '8px',
  }

  const errorStyle = {
    fontSize: '12px',
    color: 'var(--critica)',
    marginTop: '6px',
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
  }

  const inputStyle = (hasError: boolean) => ({
    background: 'var(--bg-elevated)',
    border: `1px solid ${hasError ? 'var(--critica)' : 'var(--border)'}`,
    borderRadius: '8px',
    color: 'var(--text)',
    fontSize: '14px',
    padding: '10px 14px',
    outline: 'none',
    width: '100%',
    transition: 'border-color 0.15s ease, box-shadow 0.15s ease',
    boxShadow: hasError ? '0 0 0 3px rgba(239,68,68,0.12)' : 'none',
    fontFamily: 'var(--font-body)',
  })

  return (
    <div className="animate-fade-in page-padding" style={{ maxWidth: '800px' }}>
      {/* Header */}
      <div style={{ marginBottom: '2rem' }}>
        <button
          onClick={() => router.back()}
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--text-muted)',
            cursor: 'pointer',
            fontSize: '13px',
            padding: '0',
            marginBottom: '1rem',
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
        <h1
          className="font-syne"
          style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--text)', letterSpacing: '-0.02em' }}
        >
          Novo Chamado
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginTop: '4px' }}>
          Preencha as informações abaixo para abrir um novo chamado de suporte
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        {/* Section 1: Solicitante */}
        <div style={sectionStyle}>
          <div style={sectionHeaderStyle}>
            <div
              style={{
                width: '24px',
                height: '24px',
                borderRadius: '6px',
                background: 'var(--accent-dim)',
                border: '1px solid var(--accent)33',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '11px',
                fontWeight: 700,
                color: 'var(--accent)',
                fontFamily: 'var(--font-mono)',
              }}
            >
              01
            </div>
            <h2
              className="font-syne"
              style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text)' }}
            >
              Solicitante
            </h2>
          </div>
          <div style={{ ...sectionBodyStyle, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={labelStyle}>Nome completo</label>
              <input
                type="text"
                placeholder="Seu nome"
                value={requesterName}
                onChange={(e) => {
                  setRequesterName(e.target.value)
                  if (errors.requesterName) setErrors((prev) => ({ ...prev, requesterName: undefined }))
                }}
                style={inputStyle(!!errors.requesterName)}
                onFocus={(e) => {
                  if (!errors.requesterName) {
                    ;(e.currentTarget as HTMLInputElement).style.borderColor = 'var(--accent)'
                    ;(e.currentTarget as HTMLInputElement).style.boxShadow = '0 0 0 3px var(--accent-glow)'
                  }
                }}
                onBlur={(e) => {
                  if (!errors.requesterName) {
                    ;(e.currentTarget as HTMLInputElement).style.borderColor = 'var(--border)'
                    ;(e.currentTarget as HTMLInputElement).style.boxShadow = 'none'
                  }
                }}
              />
              {errors.requesterName && (
                <p style={errorStyle}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                  {errors.requesterName}
                </p>
              )}
            </div>
            <div>
              <label style={labelStyle}>E-mail</label>
              <input
                type="email"
                placeholder="seu@email.com"
                value={requesterEmail}
                onChange={(e) => {
                  setRequesterEmail(e.target.value)
                  if (errors.requesterEmail) setErrors((prev) => ({ ...prev, requesterEmail: undefined }))
                }}
                style={inputStyle(!!errors.requesterEmail)}
                onFocus={(e) => {
                  if (!errors.requesterEmail) {
                    ;(e.currentTarget as HTMLInputElement).style.borderColor = 'var(--accent)'
                    ;(e.currentTarget as HTMLInputElement).style.boxShadow = '0 0 0 3px var(--accent-glow)'
                  }
                }}
                onBlur={(e) => {
                  if (!errors.requesterEmail) {
                    ;(e.currentTarget as HTMLInputElement).style.borderColor = 'var(--border)'
                    ;(e.currentTarget as HTMLInputElement).style.boxShadow = 'none'
                  }
                }}
              />
              {errors.requesterEmail && (
                <p style={errorStyle}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                  {errors.requesterEmail}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Section 2: Categoria */}
        <div style={sectionStyle}>
          <div style={sectionHeaderStyle}>
            <div
              style={{
                width: '24px',
                height: '24px',
                borderRadius: '6px',
                background: 'var(--accent-dim)',
                border: '1px solid var(--accent)33',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '11px',
                fontWeight: 700,
                color: 'var(--accent)',
                fontFamily: 'var(--font-mono)',
              }}
            >
              02
            </div>
            <h2
              className="font-syne"
              style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text)' }}
            >
              Categoria
            </h2>
          </div>
          <div style={sectionBodyStyle}>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 1fr)',
                gap: '10px',
              }}
            >
              {CATEGORIES.map((cat) => {
                const selected = category === cat.value
                return (
                  <button
                    key={cat.value}
                    type="button"
                    onClick={() => {
                      setCategory(cat.value)
                      if (errors.category) setErrors((prev) => ({ ...prev, category: undefined }))
                    }}
                    style={{
                      background: selected ? 'var(--accent-dim)' : 'var(--bg-elevated)',
                      border: selected ? '1px solid var(--accent)' : '1px solid var(--border)',
                      borderRadius: '10px',
                      padding: '1rem',
                      cursor: 'pointer',
                      textAlign: 'center',
                      transition: 'all 0.15s ease',
                      color: selected ? 'var(--accent)' : 'var(--text-muted)',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '8px',
                      boxShadow: selected ? '0 0 0 1px var(--accent)22 inset' : 'none',
                      fontFamily: 'var(--font-body)',
                    }}
                    onMouseEnter={(e) => {
                      if (!selected) {
                        const el = e.currentTarget as HTMLButtonElement
                        el.style.background = 'var(--bg-hover)'
                        el.style.borderColor = 'var(--border-strong)'
                        el.style.color = 'var(--text)'
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!selected) {
                        const el = e.currentTarget as HTMLButtonElement
                        el.style.background = 'var(--bg-elevated)'
                        el.style.borderColor = 'var(--border)'
                        el.style.color = 'var(--text-muted)'
                      }
                    }}
                  >
                    <span style={{ opacity: selected ? 1 : 0.6 }}>{cat.icon}</span>
                    <span style={{ fontSize: '13px', fontWeight: selected ? 600 : 400 }}>{cat.label}</span>
                    <span style={{ fontSize: '10px', opacity: 0.7, lineHeight: 1.3 }}>{cat.description}</span>
                  </button>
                )
              })}
            </div>
            {errors.category && (
              <p style={{ ...errorStyle, marginTop: '10px' }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                {errors.category}
              </p>
            )}
          </div>
        </div>

        {/* Section 3: Prioridade */}
        <div style={sectionStyle}>
          <div style={sectionHeaderStyle}>
            <div
              style={{
                width: '24px',
                height: '24px',
                borderRadius: '6px',
                background: 'var(--accent-dim)',
                border: '1px solid var(--accent)33',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '11px',
                fontWeight: 700,
                color: 'var(--accent)',
                fontFamily: 'var(--font-mono)',
              }}
            >
              03
            </div>
            <h2
              className="font-syne"
              style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text)' }}
            >
              Prioridade
            </h2>
          </div>
          <div style={sectionBodyStyle}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px' }}>
              {PRIORITIES.map((p) => {
                const selected = priority === p.value
                return (
                  <button
                    key={p.value}
                    type="button"
                    onClick={() => {
                      setPriority(p.value)
                      if (errors.priority) setErrors((prev) => ({ ...prev, priority: undefined }))
                    }}
                    style={{
                      background: selected ? p.bg : 'var(--bg-elevated)',
                      border: selected ? `1px solid ${p.color}` : '1px solid var(--border)',
                      borderLeft: `3px solid ${p.color}`,
                      borderRadius: '8px',
                      padding: '1rem 1.25rem',
                      cursor: 'pointer',
                      textAlign: 'left',
                      transition: 'all 0.15s ease',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '4px',
                      fontFamily: 'var(--font-body)',
                    }}
                    onMouseEnter={(e) => {
                      if (!selected) {
                        const el = e.currentTarget as HTMLButtonElement
                        el.style.background = p.bg
                        el.style.borderColor = `${p.color}66`
                        el.style.borderLeftColor = p.color
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!selected) {
                        const el = e.currentTarget as HTMLButtonElement
                        el.style.background = 'var(--bg-elevated)'
                        el.style.borderColor = 'var(--border)'
                        el.style.borderLeftColor = p.color
                      }
                    }}
                  >
                    <span
                      className="font-syne"
                      style={{
                        fontSize: '14px',
                        fontWeight: 700,
                        color: selected ? p.color : 'var(--text)',
                        transition: 'color 0.15s ease',
                      }}
                    >
                      {p.label}
                    </span>
                    <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{p.description}</span>
                  </button>
                )
              })}
            </div>
            {errors.priority && (
              <p style={{ ...errorStyle, marginTop: '10px' }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                {errors.priority}
              </p>
            )}
          </div>
        </div>

        {/* Section 4: Detalhes */}
        <div style={sectionStyle}>
          <div style={sectionHeaderStyle}>
            <div
              style={{
                width: '24px',
                height: '24px',
                borderRadius: '6px',
                background: 'var(--accent-dim)',
                border: '1px solid var(--accent)33',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '11px',
                fontWeight: 700,
                color: 'var(--accent)',
                fontFamily: 'var(--font-mono)',
              }}
            >
              04
            </div>
            <h2
              className="font-syne"
              style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text)' }}
            >
              Detalhes do Chamado
            </h2>
          </div>
          <div style={{ ...sectionBodyStyle, display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div>
              <label style={labelStyle}>Título do chamado</label>
              <input
                type="text"
                placeholder="Descreva resumidamente o problema ou solicitação"
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value)
                  if (errors.title) setErrors((prev) => ({ ...prev, title: undefined }))
                }}
                style={inputStyle(!!errors.title)}
                onFocus={(e) => {
                  if (!errors.title) {
                    ;(e.currentTarget as HTMLInputElement).style.borderColor = 'var(--accent)'
                    ;(e.currentTarget as HTMLInputElement).style.boxShadow = '0 0 0 3px var(--accent-glow)'
                  }
                }}
                onBlur={(e) => {
                  if (!errors.title) {
                    ;(e.currentTarget as HTMLInputElement).style.borderColor = 'var(--border)'
                    ;(e.currentTarget as HTMLInputElement).style.boxShadow = 'none'
                  }
                }}
              />
              {errors.title && (
                <p style={errorStyle}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                  {errors.title}
                </p>
              )}
            </div>
            <div>
              <label style={labelStyle}>Descrição detalhada</label>
              <textarea
                placeholder="Descreva o problema em detalhes: o que aconteceu, quando começou, quais sistemas estão afetados, o que já foi tentado..."
                value={description}
                onChange={(e) => {
                  setDescription(e.target.value)
                  if (errors.description) setErrors((prev) => ({ ...prev, description: undefined }))
                }}
                rows={6}
                style={{
                  ...inputStyle(!!errors.description),
                  resize: 'vertical',
                  lineHeight: '1.6',
                  fontFamily: 'var(--font-body)',
                }}
                onFocus={(e) => {
                  if (!errors.description) {
                    ;(e.currentTarget as HTMLTextAreaElement).style.borderColor = 'var(--accent)'
                    ;(e.currentTarget as HTMLTextAreaElement).style.boxShadow = '0 0 0 3px var(--accent-glow)'
                  }
                }}
                onBlur={(e) => {
                  if (!errors.description) {
                    ;(e.currentTarget as HTMLTextAreaElement).style.borderColor = 'var(--border)'
                    ;(e.currentTarget as HTMLTextAreaElement).style.boxShadow = 'none'
                  }
                }}
              />
              {errors.description && (
                <p style={errorStyle}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                  {errors.description}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', paddingTop: '0.5rem' }}>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => router.back()}
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="btn-primary"
            disabled={submitting}
            style={{ opacity: submitting ? 0.7 : 1 }}
          >
            {submitting ? (
              <>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ animation: 'spin 1s linear infinite' }}>
                  <path d="M21 12a9 9 0 11-6.219-8.56" />
                </svg>
                Abrindo...
              </>
            ) : (
              <>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Abrir Chamado
              </>
            )}
          </button>
        </div>
      </form>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </div>
  )
}
