import { cleanHTML } from '../utils/clean-html'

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
  createdAt: Date
  status: TicketStatus
  lecture: any
  module: any
  section: any | null
}

export const getTicketsResult = (course: any, tickets: any[]): TicketsResult => {
  const result: TicketNode[] = []

  for (const ticket of tickets) {
    if (ticket.courseId !== course.id) continue

    const lecture = course.lectures.find(({ id }) => id === ticket.lecture.id)
    const module = course.modules.find(({ id }) => id === lecture.moduleId)
    const section = course.sections.find(({ id }) => id === module.section_id) || null

    result.push({
      ...mapTicket(ticket),
      lecture,
      module,
      section
    })
  }

  return { tickets: result }
}

const mapTicket = (ticket: any): Omit<TicketNode, 'lecture' | 'module' | 'section'> => ({
  id: ticket.id,
  number: ticket.ticketNumber,
  createdAt: new Date(ticket.created),
  message: formatMessage(cleanHTML(getMessage(ticket.messages).message)),
  status: ticket.status
})

const getMessage = (messages: any[]) =>
  messages.sort((a, b) => new Date(a.created).getTime() - new Date(b.created).getTime())[0]

const formatMessage = (value: string): string =>
  value.length > MESSAGE_MAX_CHAR ? value.substring(0, MESSAGE_MAX_CHAR) : value
