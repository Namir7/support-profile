import type { AssessmentNode } from './assessments/get-assessments-progress'
import type { HomeworkNode } from './assessments/get-homeworks-progress'

export const getGroupedAssessmentsByCourse = (
  assessments: AssessmentNode<HomeworkNode>[]
): AssessmentNode<HomeworkNode>[][] => {
  const courseGroups: AssessmentNode<HomeworkNode>[][] = []

  for (const assessment of assessments) {
    const index = courseGroups.findIndex((group) => {
      const courseGroupId = group[0].course.id

      return courseGroupId === assessment.course.id
    })

    if (index === -1) {
      courseGroups.push([assessment])
    } else {
      courseGroups[index].push(assessment)
    }
  }

  return courseGroups
}

export const getGroupedAssessmentsByLectures = (
  assessments: AssessmentNode<HomeworkNode>[]
): AssessmentNode<HomeworkNode>[][] => {
  const lectureGroups: AssessmentNode<HomeworkNode>[][] = []

  for (const assessment of assessments) {
    const index = lectureGroups.findIndex((group) => {
      const lectureGroupId = group[0].lecture.id

      return lectureGroupId === assessment.lecture.id
    })

    if (index === -1) {
      lectureGroups.push([assessment])
    } else {
      lectureGroups[index].push(assessment)
    }
  }

  return lectureGroups
}

export const filterAssessmentWithSubmissions = (assessments: AssessmentNode<HomeworkNode>[]) =>
  assessments.filter((assessment) => assessment.submissions.length)
