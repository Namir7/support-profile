import type { AssessmentNode } from './assessments/get-assessments-progress'
import { getHomeworksProgress, type HomeworkNode } from './assessments/get-homeworks-progress'

export const getBoundHomeworksFromAllCourses = (
  assessment: AssessmentNode<HomeworkNode>,
  assessments: any[],
  submissions: any[],
  courses: any[]
) => {
  if (!assessment.lecture.analogId || assessment.type !== 'homework') return []

  const boundHomeworks: AssessmentNode<HomeworkNode>[] = []

  for (const course of courses) {
    const boundLectures = course.lectures.filter(
      ({ analogId }) => assessment.lecture.analogId === analogId
    )

    const boundAssessments = assessments.filter(
      (boundAssessment) =>
        assessment.id !== boundAssessment.id &&
        assessment.lecture.id !== boundAssessment.lecture.id &&
        boundAssessment.type === 'default' &&
        boundLectures.some((boundLecture) => boundLecture.id === boundAssessment.lecture.id)
    )

    boundHomeworks.push(
      ...(getHomeworksProgress(course, boundAssessments, submissions)
        .homeworks as AssessmentNode<HomeworkNode>[])
    )
  }

  return boundHomeworks
}

export const getBoundHomeworksFromOneCourse = (
  assessment: AssessmentNode<HomeworkNode>,
  assessments: any[],
  submissions: any[],
  course: any
): AssessmentNode<HomeworkNode>[] => {
  if (!assessment.lecture.analogId || assessment.type !== 'homework') return []

  const boundLectures = course.lectures.filter(
    ({ analogId }) => assessment.lecture.analogId === analogId
  )

  const boundAssessments = assessments.filter(
    (boundAssessment) =>
      assessment.id !== boundAssessment.id &&
      assessment.lecture.id !== boundAssessment.lecture.id &&
      boundAssessment.type === 'default' &&
      boundLectures.some((boundLecture) => boundLecture.id === boundAssessment.lecture.id)
  )

  return getHomeworksProgress(course, boundAssessments, submissions)
    .homeworks as AssessmentNode<HomeworkNode>[]
}
