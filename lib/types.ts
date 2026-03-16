export type Category =
  | 'TI'
  | 'RH'
  | 'Financeiro'
  | 'Infraestrutura'
  | 'Comercial'
  | 'Facilities'
  | 'Outro'

export type Priority = 'baixa' | 'media' | 'alta' | 'critica'

export type Status =
  | 'aberto'
  | 'em_andamento'
  | 'aguardando'
  | 'resolvido'
  | 'fechado'

export type HistoryType =
  | 'criado'
  | 'status'
  | 'prioridade'
  | 'comentario'
  | 'atribuido'

export interface HistoryEntry {
  id: string
  timestamp: string
  type: HistoryType
  message: string
  author: string
  oldValue?: string
  newValue?: string
}

export interface Ticket {
  id: string
  title: string
  description: string
  category: Category
  priority: Priority
  status: Status
  createdAt: string
  updatedAt: string
  requesterName: string
  requesterEmail: string
  assignedTo?: string
  history: HistoryEntry[]
}
