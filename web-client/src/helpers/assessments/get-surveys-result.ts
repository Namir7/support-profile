import { cleanHTML } from '@/utils/clean-html'
import { AssessmentType, getAssessmentsProgress } from './get-assessments-progress'

export enum QuestionType {
  SINGLE_CHOICE = 'singleChoice',
  MULTICHOICE = 'multiChoice',
  RATE = 'rate',
  TRUE_FALSE = 'trueFalse',
  SHORT_ANSWER = 'shortAnswer',
  FILE_UPLOAD = 'upload'
}

export type SurveysResults = {
  surveys: SurveyNode[]
}

export type SurveyNode = {
  id: string
  type: 'survey'
  title: string
  commonId: string
}

type SubmissionNode = {
  id: string
  status: string
  submittedAt: Date
  gradedAt: Date
  startedAt: Date
  answers: AnswerNode[]
}

export type AnswerNode = {
  id: string
  value: string | string[]

  files?: FileNode[]
  question: QuestionNode
}

type FileNode = {
  id: string
  name: string
  url: string
}

type QuestionNode = {
  id: string
  title: string
  type: string
}

export const getSurveysResult = (
  course: any,
  surveys: any[],
  submissions: any[],
  answers: any[]
) => {
  const mapSubmission = (submission: any): SubmissionNode => {
    const submissionAnswers = answers.find(({ id }) => id === submission.id)

    return {
      id: submission.id,
      status: submission.status,
      startedAt: submission.created,
      submittedAt: submission.submittedAt,
      gradedAt: submission.gradedAt,
      answers: submissionAnswers?.answers.map(mapAnswer) || []
    }
  }

  const { assessments } = getAssessmentsProgress<SurveyNode, SubmissionNode>(
    course,
    surveys,
    submissions,
    AssessmentType.SURVEY,
    [mapSurvey, mapSubmission]
  )

  return { surveys: assessments }
}

const mapSurvey = (survey: any): SurveyNode => ({
  id: survey.id,
  type: 'survey',
  title: survey.title,
  commonId: survey.commonId
})

const mapAnswer = (answer: any): AnswerNode => {
  let answerValue: string | string[] = ''
  let files: FileNode[] | null = null

  if (answer.question.type === QuestionType.SINGLE_CHOICE) {
    answerValue = answer.data.isUserInput ? answer.data.userInput : answer.data.value
  } else if (answer.question.type === QuestionType.MULTICHOICE) {
    answerValue = answer.data.map(({ value, userInput, isUserInput }) =>
      isUserInput ? userInput : value
    )
  } else if (answer.question.type === QuestionType.RATE) {
    answerValue = answer.data.value
  } else if (answer.question.type === QuestionType.TRUE_FALSE) {
    answerValue = answer.data.value
  } else if (answer.question.type === QuestionType.SHORT_ANSWER) {
    answerValue = answer.data.userInput ? cleanHTML(answer.data.userInput) : ''
  } else if (answer.question.type === QuestionType.FILE_UPLOAD) {
    answerValue = answer.data.userInput ? cleanHTML(answer.data.userInput) : ''
    files = answer.files.map(mapFiles)
  }

  return {
    id: answer.id,
    value: answerValue,
    ...(files && { files }),
    question: mapQuestion(answer.question)
  }
}

const mapQuestion = (question: any): QuestionNode => ({
  id: question.id,
  type: question.type,
  title: question.title
})

const mapFiles = (file: any): FileNode => ({
  id: file.id,
  name: `${file.title}.${file.extension}`,
  url: file.url
})
