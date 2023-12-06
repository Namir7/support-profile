import { replaceHTML } from '../utils/clean-html'

export enum TicketStatus {
  DRAFT = 'draft',
  NEW = 'new',
  ANSWERED = 'answered',
  OPEN = 'open',
  REOPEN = 'reopen',
  RESOLVED = 'resolved',
  AUTORESOLVED = 'autoresolved'
}

const MESSAGE_MAX_CHAR = 500

export type TicketsResult = {
  tickets: TicketNode[]
}

export type TicketNode = {
  id: string
  number: string
  message: string
  // lecture deleted
  sourceDeleted: boolean
  createdAt: Date
  status: TicketStatus
  includesImage: boolean
  includesFile: boolean
  lecture: any
  module: any
  section: any | null
}

export const getTicketsResult = (course: any, tickets: any[]): TicketsResult => {
  const result: TicketNode[] = []

  for (const ticket of tickets) {
    if (ticket.courseId !== course.id) continue

    let lecture: any = null
    let module: any = null
    let section: any = null

    lecture = course.lectures.find(({ id }) => id === ticket.lecture?.id) || null

    if (lecture) {
      module = course.modules.find(({ id }) => id === lecture?.moduleId) || null
      section = course.sections.find(({ id }) => id === module?.section_id) || null
    }

    // TODO: temp - fix in LMSP-3070
    if (!(lecture && module)) {
      continue
    }

    const sourceDeleted = !lecture

    result.push({
      ...mapTicket(ticket),
      sourceDeleted,
      lecture,
      module,
      section
    })
  }

  return { tickets: result }
}

const mapTicket = (
  ticket: any
): Omit<TicketNode, 'sourceDeleted' | 'lecture' | 'module' | 'section'> => {
  const messageItem = getMessage(ticket.messages)
  const sanitized = replaceHTML(messageItem.message)

  return {
    id: ticket.id,
    number: ticket.ticketNumber,
    createdAt: new Date(ticket.created),
    message: formatMessage(sanitized),
    includesImage: checkIncludesImage(messageItem),
    includesFile: checkIncludesFile(messageItem),
    status: ticket.status
  }
}

const getMessage = (messages: any[]) =>
  messages.sort((a, b) => new Date(a.created).getTime() - new Date(b.created).getTime())[0]

const formatMessage = (value: string): string =>
  value.length > MESSAGE_MAX_CHAR ? value.substring(0, MESSAGE_MAX_CHAR - 3) + '...' : value

const checkIncludesImage = (message: any): boolean => {
  const pattern = /<img\s[^>]*?src\s*=\s*['"]([^'"]*?)['"][^>]*?>/

  return pattern.test(message.message)
}

const checkIncludesFile = (message: any) => message.files.length > 0
