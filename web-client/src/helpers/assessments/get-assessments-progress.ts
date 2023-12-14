export type AssessmentsProgress<A, S> = {
  assessments: AssessmentNode<A, S>[]
}

export type AssessmentNode<A, S = Record<string, unknown>[]> = A & {
  lecture: any
  module: any
  section: any
  course: any
  bound?: any[]
  submissions: S[]
}

export enum AssessmentType {
  HOMEWORK = 'homework',
  QUIZ = 'quiz',
  SURVEY = 'survey'
}

type MapAssessmentType<A> = (assessement: any) => A
type MapSubmissionType<S> = (submission: any) => S

export const getAssessmentsProgress = <A, S>(
  course: any,
  assessments: any[],
  submissions: any[],
  type: AssessmentType,
  [mapAssessement, mapSubmission]: [MapAssessmentType<A>, MapSubmissionType<S>]
): AssessmentsProgress<A, S> => {
  const courseAssessments: AssessmentNode<A, S>[] = []

  for (const assessment of assessments) {
    const includes = course.lectures
      .map((lecture: any) => lecture.id)
      .includes(assessment.lecture.id)

    if (includes) {
      const assessementSubmissions = getSubmissions<S>(assessment, submissions, type).map(
        mapSubmission
      )

      const lecture = course.lectures.find((lecture: any) => lecture.id === assessment.lecture.id)
      const module = course.modules.find((module: any) => module.id === lecture.moduleId)

      // TODO: temp - fix in LMSP-3070
      if (!(lecture && module)) {
        continue
      }

      const section = course.sections.find((section: any) => section.id === module.section_id)

      const courseAssessment = {
        ...mapAssessement(assessment),
        lecture,
        module,
        section,
        course,
        submissions: assessementSubmissions
      }

      courseAssessments.push(courseAssessment)
    }
  }

  const courseAssessmentsSorted = sortAssessmentsByStructure(courseAssessments)

  return { assessments: courseAssessmentsSorted }
}

const getSubmissions = <S>(assessment: any, submissions: any[], type: AssessmentType): S[] =>
  submissions
    .filter((submission: any) => {
      switch (type) {
        case AssessmentType.HOMEWORK:
          return submission.assessment && submission.assessment.id === assessment.id
        case AssessmentType.SURVEY:
          return submission.assessment && submission.assessment.id === assessment.id
        case AssessmentType.QUIZ:
          return submission.quiz && submission.quiz.commonId === assessment.commonId
      }
    })
    .sort((a: any, b: any) => {
      switch (type) {
        case AssessmentType.HOMEWORK:
          // return b.attempt - a.attempt
          return new Date(b.created).valueOf() - new Date(a.created).valueOf()
        case AssessmentType.SURVEY:
          // return b.attempt - a.attempt
          return new Date(b.created).valueOf() - new Date(a.created).valueOf()
        case AssessmentType.QUIZ:
          return new Date(b.created).valueOf() - new Date(a.created).valueOf()
      }
    })

const sortAssessmentsByStructure = <A, S>(
  assessmentsNodes: AssessmentNode<A, S>[]
): AssessmentNode<A, S>[] =>
  assessmentsNodes.sort((a, b) => {
    const sectionDefined = a.section && b.section

    // got error where module is undefined
    const moduleDefined = a.module && b.module
    const lectureDefined = a.lecture && b.lecture

    if (sectionDefined && a.section.sort - b.section.sort !== 0) {
      return a.section.sort - b.section.sort
    }

    if (moduleDefined && a.module.sort - b.module.sort !== 0) {
      return a.module.sort - b.module.sort
    }

    if (lectureDefined && a.lecture.sort - b.lecture.sort !== 0) {
      return a.lecture.sort - b.lecture.sort
    }

    return 0
  })
