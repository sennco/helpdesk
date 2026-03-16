import { Ticket, Status, Priority, HistoryEntry, Category } from './types'

const STORAGE_KEY = 'helpdesk_tickets'

const SAMPLE_TICKETS: Ticket[] = [
  {
    id: 'HLP-2025-1001',
    title: 'Computador não liga após atualização do Windows',
    description:
      'Após a atualização automática do Windows 11 realizada ontem à noite, o computador do setor de contabilidade não consegue mais inicializar. A tela fica preta após o logo da BIOS. Já tentamos reiniciar diversas vezes sem sucesso. O equipamento é um Dell OptiPlex 7090 com 16GB RAM.',
    category: 'TI',
    priority: 'critica',
    status: 'em_andamento',
    createdAt: '2025-03-10T08:23:00.000Z',
    updatedAt: '2025-03-10T10:45:00.000Z',
    requesterName: 'Fernanda Oliveira',
    requesterEmail: 'fernanda.oliveira@empresa.com.br',
    assignedTo: 'Carlos Técnico',
    history: [
      {
        id: 'h-1001-1',
        timestamp: '2025-03-10T08:23:00.000Z',
        type: 'criado',
        message: 'Chamado aberto por Fernanda Oliveira',
        author: 'Fernanda Oliveira',
      },
      {
        id: 'h-1001-2',
        timestamp: '2025-03-10T09:00:00.000Z',
        type: 'atribuido',
        message: 'Chamado atribuído a Carlos Técnico',
        author: 'Supervisor TI',
        newValue: 'Carlos Técnico',
      },
      {
        id: 'h-1001-3',
        timestamp: '2025-03-10T09:15:00.000Z',
        type: 'status',
        message: 'Status atualizado de Aberto para Em Andamento',
        author: 'Carlos Técnico',
        oldValue: 'aberto',
        newValue: 'em_andamento',
      },
      {
        id: 'h-1001-4',
        timestamp: '2025-03-10T10:45:00.000Z',
        type: 'comentario',
        message:
          'Verificado o problema. Parece ser corrupção no bootloader após a atualização KB5034441. Vou tentar recuperar via WinRE.',
        author: 'Carlos Técnico',
      },
    ],
  },
  {
    id: 'HLP-2025-1002',
    title: 'Solicitação de acesso ao sistema ERP para novo funcionário',
    description:
      'Preciso solicitar a criação de perfil de acesso no sistema ERP Totvs para a nova colaboradora Mariana Santos, que inicia na segunda-feira no setor de Faturamento. O perfil necessário é o de Analista Financeiro Júnior conforme documentação de RH anexada.',
    category: 'RH',
    priority: 'alta',
    status: 'aberto',
    createdAt: '2025-03-11T14:10:00.000Z',
    updatedAt: '2025-03-11T14:10:00.000Z',
    requesterName: 'Patricia Rodrigues',
    requesterEmail: 'patricia.rodrigues@empresa.com.br',
    history: [
      {
        id: 'h-1002-1',
        timestamp: '2025-03-11T14:10:00.000Z',
        type: 'criado',
        message: 'Chamado aberto por Patricia Rodrigues',
        author: 'Patricia Rodrigues',
      },
    ],
  },
  {
    id: 'HLP-2025-1003',
    title: 'Impressora do financeiro imprimindo com faixas brancas',
    description:
      'A impressora HP LaserJet Pro MFP M428fdw localizada na sala do financeiro está apresentando faixas brancas horizontais nas impressões. O problema começou há dois dias. Já tentamos substituir o cartucho de toner mas o problema persiste. A impressora é usada para emissão de boletos e notas fiscais.',
    category: 'TI',
    priority: 'media',
    status: 'aguardando',
    createdAt: '2025-03-09T11:30:00.000Z',
    updatedAt: '2025-03-12T09:00:00.000Z',
    requesterName: 'Roberto Almeida',
    requesterEmail: 'roberto.almeida@empresa.com.br',
    assignedTo: 'Maria Suporte',
    history: [
      {
        id: 'h-1003-1',
        timestamp: '2025-03-09T11:30:00.000Z',
        type: 'criado',
        message: 'Chamado aberto por Roberto Almeida',
        author: 'Roberto Almeida',
      },
      {
        id: 'h-1003-2',
        timestamp: '2025-03-09T14:00:00.000Z',
        type: 'atribuido',
        message: 'Chamado atribuído a Maria Suporte',
        author: 'Supervisor TI',
        newValue: 'Maria Suporte',
      },
      {
        id: 'h-1003-3',
        timestamp: '2025-03-10T10:00:00.000Z',
        type: 'status',
        message: 'Status atualizado para Aguardando peça de reposição',
        author: 'Maria Suporte',
        oldValue: 'em_andamento',
        newValue: 'aguardando',
      },
      {
        id: 'h-1003-4',
        timestamp: '2025-03-12T09:00:00.000Z',
        type: 'comentario',
        message:
          'Peça solicitada ao fornecedor. Previsão de chegada: até quinta-feira. Enquanto isso, utilizar a impressora da recepção.',
        author: 'Maria Suporte',
      },
    ],
  },
  {
    id: 'HLP-2025-1004',
    title: 'Vazamento de água no teto do escritório 3º andar',
    description:
      'Identificado vazamento de água no teto próximo às salas 304 e 305 no 3º andar. O vazamento está pingando sobre mesas de trabalho e existe risco de contato com equipamentos eletrônicos. Situação urgente que requer atenção imediata da equipe de manutenção predial.',
    category: 'Facilities',
    priority: 'critica',
    status: 'em_andamento',
    createdAt: '2025-03-12T07:45:00.000Z',
    updatedAt: '2025-03-12T08:30:00.000Z',
    requesterName: 'Gustavo Pereira',
    requesterEmail: 'gustavo.pereira@empresa.com.br',
    assignedTo: 'Equipe Manutenção',
    history: [
      {
        id: 'h-1004-1',
        timestamp: '2025-03-12T07:45:00.000Z',
        type: 'criado',
        message: 'Chamado aberto por Gustavo Pereira',
        author: 'Gustavo Pereira',
      },
      {
        id: 'h-1004-2',
        timestamp: '2025-03-12T08:00:00.000Z',
        type: 'prioridade',
        message: 'Prioridade elevada para Crítica',
        author: 'Supervisor Facilities',
        oldValue: 'alta',
        newValue: 'critica',
      },
      {
        id: 'h-1004-3',
        timestamp: '2025-03-12T08:30:00.000Z',
        type: 'status',
        message: 'Equipe de manutenção acionada e a caminho',
        author: 'Supervisor Facilities',
        oldValue: 'aberto',
        newValue: 'em_andamento',
      },
    ],
  },
  {
    id: 'HLP-2025-1005',
    title: 'Relatório de comissões de vendas com valores incorretos',
    description:
      'O relatório mensal de comissões de fevereiro gerado pelo sistema está apresentando valores incorretos para os representantes da região Sul. Os valores estão sendo calculados com a alíquota antiga de 2,5% ao invés de 3,2% conforme tabela aprovada em janeiro/2025. Afeta o pagamento de 12 representantes.',
    category: 'Comercial',
    priority: 'alta',
    status: 'resolvido',
    createdAt: '2025-03-05T09:20:00.000Z',
    updatedAt: '2025-03-08T16:30:00.000Z',
    requesterName: 'Juliana Martins',
    requesterEmail: 'juliana.martins@empresa.com.br',
    assignedTo: 'Equipe Desenvolvimento',
    history: [
      {
        id: 'h-1005-1',
        timestamp: '2025-03-05T09:20:00.000Z',
        type: 'criado',
        message: 'Chamado aberto por Juliana Martins',
        author: 'Juliana Martins',
      },
      {
        id: 'h-1005-2',
        timestamp: '2025-03-05T11:00:00.000Z',
        type: 'atribuido',
        message: 'Atribuído para Equipe Desenvolvimento',
        author: 'Gerente TI',
        newValue: 'Equipe Desenvolvimento',
      },
      {
        id: 'h-1005-3',
        timestamp: '2025-03-06T14:00:00.000Z',
        type: 'comentario',
        message:
          'Identificada a causa raiz: parâmetro de alíquota não atualizado na tabela de configurações do módulo Comercial. Correção em andamento.',
        author: 'Dev Lucas',
      },
      {
        id: 'h-1005-4',
        timestamp: '2025-03-07T10:00:00.000Z',
        type: 'status',
        message: 'Aguardando validação do relatório corrigido pelo financeiro',
        author: 'Dev Lucas',
        oldValue: 'em_andamento',
        newValue: 'aguardando',
      },
      {
        id: 'h-1005-5',
        timestamp: '2025-03-08T16:30:00.000Z',
        type: 'status',
        message: 'Relatório validado e aprovado. Chamado resolvido.',
        author: 'Juliana Martins',
        oldValue: 'aguardando',
        newValue: 'resolvido',
      },
    ],
  },
  {
    id: 'HLP-2025-1006',
    title: 'VPN corporativa não conecta após mudança de senha',
    description:
      'Após realizar a troca de senha obrigatória do Active Directory, não consigo mais me conectar à VPN corporativa Cisco AnyConnect. O erro exibido é: "AnyConnect cannot confirm it is connected to your secure gateway". Trabalho em regime de home office e preciso de acesso urgente aos sistemas internos.',
    category: 'Infraestrutura',
    priority: 'alta',
    status: 'resolvido',
    createdAt: '2025-03-07T16:00:00.000Z',
    updatedAt: '2025-03-07T17:30:00.000Z',
    requesterName: 'Alexandre Costa',
    requesterEmail: 'alexandre.costa@empresa.com.br',
    assignedTo: 'Infra Redes',
    history: [
      {
        id: 'h-1006-1',
        timestamp: '2025-03-07T16:00:00.000Z',
        type: 'criado',
        message: 'Chamado aberto por Alexandre Costa',
        author: 'Alexandre Costa',
      },
      {
        id: 'h-1006-2',
        timestamp: '2025-03-07T16:20:00.000Z',
        type: 'atribuido',
        message: 'Atribuído para Infra Redes',
        author: 'Supervisor TI',
        newValue: 'Infra Redes',
      },
      {
        id: 'h-1006-3',
        timestamp: '2025-03-07T17:00:00.000Z',
        type: 'comentario',
        message:
          'Problema identificado: cache de certificado desatualizado. Solução: limpar cache do AnyConnect e reconectar com as novas credenciais.',
        author: 'Infra Redes',
      },
      {
        id: 'h-1006-4',
        timestamp: '2025-03-07T17:30:00.000Z',
        type: 'status',
        message: 'Usuário confirmou acesso restaurado. Chamado resolvido.',
        author: 'Infra Redes',
        oldValue: 'em_andamento',
        newValue: 'resolvido',
      },
    ],
  },
  {
    id: 'HLP-2025-1007',
    title: 'Solicitação de cadeira ergonômica para posto de trabalho',
    description:
      'Solicito a substituição da cadeira do meu posto de trabalho por um modelo ergonômico. Estou apresentando dores lombares recorrentes e o médico do trabalho recomendou o uso de cadeira com apoio lombar ajustável. Tenho laudo médico disponível para apresentar ao RH.',
    category: 'RH',
    priority: 'media',
    status: 'aberto',
    createdAt: '2025-03-11T10:00:00.000Z',
    updatedAt: '2025-03-11T10:00:00.000Z',
    requesterName: 'Camila Ferreira',
    requesterEmail: 'camila.ferreira@empresa.com.br',
    history: [
      {
        id: 'h-1007-1',
        timestamp: '2025-03-11T10:00:00.000Z',
        type: 'criado',
        message: 'Chamado aberto por Camila Ferreira',
        author: 'Camila Ferreira',
      },
    ],
  },
  {
    id: 'HLP-2025-1008',
    title: 'Nota fiscal eletrônica não está sendo emitida pelo sistema',
    description:
      'Desde as 14h de hoje o sistema de emissão de NF-e está retornando erro de certificado digital expirado. Não conseguimos emitir nenhuma nota fiscal. Temos pedidos pendentes de entrega que dependem da emissão urgente das notas. O módulo afetado é o NFe v4.0 do sistema ERP Protheus.',
    category: 'Financeiro',
    priority: 'critica',
    status: 'em_andamento',
    createdAt: '2025-03-12T14:05:00.000Z',
    updatedAt: '2025-03-12T14:40:00.000Z',
    requesterName: 'Luciana Barros',
    requesterEmail: 'luciana.barros@empresa.com.br',
    assignedTo: 'Fiscal TI',
    history: [
      {
        id: 'h-1008-1',
        timestamp: '2025-03-12T14:05:00.000Z',
        type: 'criado',
        message: 'Chamado aberto por Luciana Barros',
        author: 'Luciana Barros',
      },
      {
        id: 'h-1008-2',
        timestamp: '2025-03-12T14:20:00.000Z',
        type: 'atribuido',
        message: 'Atribuído para Fiscal TI — prioridade máxima',
        author: 'Gerente Financeiro',
        newValue: 'Fiscal TI',
      },
      {
        id: 'h-1008-3',
        timestamp: '2025-03-12T14:40:00.000Z',
        type: 'comentario',
        message:
          'Confirmado: certificado A1 expirou hoje. Estamos em contato com a certificadora para emissão emergencial. Prazo estimado: 2h.',
        author: 'Fiscal TI',
      },
    ],
  },
  {
    id: 'HLP-2025-1009',
    title: 'Câmera de segurança do estacionamento offline',
    description:
      'A câmera de monitoramento número 07 localizada no estacionamento coberto está offline desde o dia 08/03. Já verificamos a alimentação elétrica e o cabo de rede, ambos aparentemente normais. A câmera é uma Intelbras VIP 3230 SD IR e normalmente aparece no NVR da recepção.',
    category: 'Infraestrutura',
    priority: 'baixa',
    status: 'fechado',
    createdAt: '2025-03-08T09:15:00.000Z',
    updatedAt: '2025-03-11T11:00:00.000Z',
    assignedTo: 'Infra Redes',
    requesterName: 'Diego Santos',
    requesterEmail: 'diego.santos@empresa.com.br',
    history: [
      {
        id: 'h-1009-1',
        timestamp: '2025-03-08T09:15:00.000Z',
        type: 'criado',
        message: 'Chamado aberto por Diego Santos',
        author: 'Diego Santos',
      },
      {
        id: 'h-1009-2',
        timestamp: '2025-03-09T10:00:00.000Z',
        type: 'status',
        message: 'Técnico agendado para visita',
        author: 'Infra Redes',
        oldValue: 'aberto',
        newValue: 'em_andamento',
      },
      {
        id: 'h-1009-3',
        timestamp: '2025-03-10T14:00:00.000Z',
        type: 'comentario',
        message:
          'Câmera substituída por unidade reserva. Aguardando RMA do fornecedor para reparo da original.',
        author: 'Infra Redes',
      },
      {
        id: 'h-1009-4',
        timestamp: '2025-03-11T11:00:00.000Z',
        type: 'status',
        message: 'Câmera operacional com unidade reserva. Chamado fechado.',
        author: 'Infra Redes',
        oldValue: 'resolvido',
        newValue: 'fechado',
      },
    ],
  },
  {
    id: 'HLP-2025-1010',
    title: 'Projetor da sala de reunião principal não conecta via HDMI',
    description:
      'O projetor Epson EB-X51 da sala de reunião principal (Sala Athena, 2º andar) não está reconhecendo o sinal HDMI de notebooks. O projetor liga normalmente mas exibe "No Signal" ao conectar qualquer laptop. Utilizamos essa sala diariamente para apresentações com clientes.',
    category: 'Facilities',
    priority: 'media',
    status: 'aberto',
    createdAt: '2025-03-12T11:30:00.000Z',
    updatedAt: '2025-03-12T11:30:00.000Z',
    requesterName: 'Renata Lima',
    requesterEmail: 'renata.lima@empresa.com.br',
    history: [
      {
        id: 'h-1010-1',
        timestamp: '2025-03-12T11:30:00.000Z',
        type: 'criado',
        message: 'Chamado aberto por Renata Lima',
        author: 'Renata Lima',
      },
    ],
  },
]

export function getTickets(): Ticket[] {
  if (typeof window === 'undefined') return SAMPLE_TICKETS
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(SAMPLE_TICKETS))
    return SAMPLE_TICKETS
  }
  try {
    return JSON.parse(raw) as Ticket[]
  } catch {
    return SAMPLE_TICKETS
  }
}

export function saveTickets(tickets: Ticket[]): void {
  if (typeof window === 'undefined') return
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tickets))
}

export function getTicketById(id: string): Ticket | undefined {
  return getTickets().find((t) => t.id === id)
}

function generateId(): string {
  const num = String(Math.floor(1000 + Math.random() * 9000))
  return `HLP-2025-${num}`
}

function nowISO(): string {
  return new Date().toISOString()
}

export function createTicket(data: {
  title: string
  description: string
  category: Category
  priority: Priority
  requesterName: string
  requesterEmail: string
}): Ticket {
  const tickets = getTickets()
  const now = nowISO()
  const id = generateId()

  const ticket: Ticket = {
    id,
    title: data.title,
    description: data.description,
    category: data.category,
    priority: data.priority,
    status: 'aberto',
    createdAt: now,
    updatedAt: now,
    requesterName: data.requesterName,
    requesterEmail: data.requesterEmail,
    history: [
      {
        id: `h-${Date.now()}`,
        timestamp: now,
        type: 'criado',
        message: `Chamado aberto por ${data.requesterName}`,
        author: data.requesterName,
      },
    ],
  }

  tickets.push(ticket)
  saveTickets(tickets)
  return ticket
}

export function updateTicketStatus(
  id: string,
  newStatus: Status,
  author: string
): void {
  const tickets = getTickets()
  const idx = tickets.findIndex((t) => t.id === id)
  if (idx === -1) return
  const ticket = tickets[idx]
  const now = nowISO()

  const entry: HistoryEntry = {
    id: `h-${Date.now()}`,
    timestamp: now,
    type: 'status',
    message: `Status atualizado de ${statusLabel(ticket.status)} para ${statusLabel(newStatus)}`,
    author,
    oldValue: ticket.status,
    newValue: newStatus,
  }

  ticket.status = newStatus
  ticket.updatedAt = now
  ticket.history.push(entry)
  tickets[idx] = ticket
  saveTickets(tickets)
}

export function updateTicketPriority(
  id: string,
  newPriority: Priority,
  author: string
): void {
  const tickets = getTickets()
  const idx = tickets.findIndex((t) => t.id === id)
  if (idx === -1) return
  const ticket = tickets[idx]
  const now = nowISO()

  const entry: HistoryEntry = {
    id: `h-${Date.now()}`,
    timestamp: now,
    type: 'prioridade',
    message: `Prioridade alterada de ${priorityLabel(ticket.priority)} para ${priorityLabel(newPriority)}`,
    author,
    oldValue: ticket.priority,
    newValue: newPriority,
  }

  ticket.priority = newPriority
  ticket.updatedAt = now
  ticket.history.push(entry)
  tickets[idx] = ticket
  saveTickets(tickets)
}

export function addComment(
  id: string,
  comment: string,
  author: string
): void {
  const tickets = getTickets()
  const idx = tickets.findIndex((t) => t.id === id)
  if (idx === -1) return
  const ticket = tickets[idx]
  const now = nowISO()

  const entry: HistoryEntry = {
    id: `h-${Date.now()}`,
    timestamp: now,
    type: 'comentario',
    message: comment,
    author,
  }

  ticket.updatedAt = now
  ticket.history.push(entry)
  tickets[idx] = ticket
  saveTickets(tickets)
}

export function assignTicket(
  id: string,
  assignee: string,
  author: string
): void {
  const tickets = getTickets()
  const idx = tickets.findIndex((t) => t.id === id)
  if (idx === -1) return
  const ticket = tickets[idx]
  const now = nowISO()

  const entry: HistoryEntry = {
    id: `h-${Date.now()}`,
    timestamp: now,
    type: 'atribuido',
    message: `Chamado atribuído a ${assignee}`,
    author,
    newValue: assignee,
  }

  ticket.assignedTo = assignee
  ticket.updatedAt = now
  ticket.history.push(entry)
  tickets[idx] = ticket
  saveTickets(tickets)
}

function statusLabel(status: Status): string {
  const map: Record<Status, string> = {
    aberto: 'Aberto',
    em_andamento: 'Em Andamento',
    aguardando: 'Aguardando',
    resolvido: 'Resolvido',
    fechado: 'Fechado',
  }
  return map[status]
}

function priorityLabel(priority: Priority): string {
  const map: Record<Priority, string> = {
    baixa: 'Baixa',
    media: 'Média',
    alta: 'Alta',
    critica: 'Crítica',
  }
  return map[priority]
}
