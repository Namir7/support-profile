import { cleanHTML } from '@/utils/clean-html'
import { AssessmentType, getAssessmentsProgress } from './get-assessments-progress'

export enum QuestionType {
  SINGLE_CHOICE = 'singleChoice',
  MULTICHOICE = 'multiChoice',
  SHORT_ANSWER = 'shortAnswer'
}

export type SurveysResults = {
  surveys: SurveyNode[]
}

export type SurveyNode = {
  id: string
  type: 'survey'
  title: string
}

type SubmissionNode = {
  id: string
  answers: AnswerNode[]
}

export type AnswerNode = {
  id: string
  value: string | string[]
  question: QuestionNode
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
      answers: submissionAnswers.answers.map(mapAnswer)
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
  title: survey.title
})

const mapAnswer = (answer: any): AnswerNode => {
  let answerValue: string | string[] = ''

  if (answer.question.type === QuestionType.SINGLE_CHOICE) {
    answerValue = answer.data.value
  } else if (answer.question.type === QuestionType.MULTICHOICE) {
    answerValue = answer.data.map(({ value }) => value)
  } else if (answer.question.type === QuestionType.SHORT_ANSWER) {
    answerValue = cleanHTML(answer.data.userInput)
  }

  return {
    id: answer.id,
    value: answerValue,
    question: mapQuestion(answer.question)
  }
}

const mapQuestion = (question: any): QuestionNode => ({
  id: question.id,
  type: question.type,
  title: question.title
})
