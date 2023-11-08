import type { AssessmentNode } from './assessments/get-assessments-progress'

export const getLastSubmission = (assessment: AssessmentNode<any>) =>
  assessment.submissions.sort(
    (a, b) =>
      new Date(b.gradedAt || b.submittedAt).valueOf() -
      new Date(a.gradedAt || a.submittedAt).valueOf()
  )[0]