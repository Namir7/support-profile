export type EmailNode = {
  email: string
  from?: Date
  to?: Date
}

export const getUserEmails = (emailsHistory: any[]): EmailNode[] =>
  emailsHistory.map((emailHistoryRecord) => ({
    email: emailHistoryRecord.before,
    to: emailHistoryRecord.created,
    from: getPreviousRecord(emailHistoryRecord.before, emailsHistory)?.created
  }))

const getPreviousRecord = (email: string, emailsHistory: any[]): any =>
  emailsHistory.find(({ after }) => after === email)
