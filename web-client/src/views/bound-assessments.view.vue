<script setup lang="ts">
import SubmissionHomeworkView from './submissions/submission-homework.view.vue'
import BindIcon from '../icons/bind.icon.vue'

import { PropType } from 'vue'
import { AssessmentNode } from '../helpers/assessments/get-assessments-progress'
import { HomeworkNode } from '../helpers/assessments/get-homeworks-progress'
import {
  getGroupedAssessmentsByCourse,
  getGroupedAssessmentsByLectures,
  filterAssessmentWithSubmissions
} from '../helpers/get-grouped-assessments'
import { getSectionOverallNumber } from '../helpers/get-section-number'
import { getTutorUIUrl } from '../utils/get-tutor-ui-url'
import { getSubmissionStatus, SubmissionStatus } from '../helpers/get-submission-status'

defineProps({
  assessment: Object as PropType<AssessmentNode<HomeworkNode>>
})

const groupedByCourse = (assessments: any[]) => getGroupedAssessmentsByCourse(assessments)
const groupedByLecture = (assessments: any[]) => getGroupedAssessmentsByLectures(assessments)

const course = (group: any[]) => group[0].course
const lecture = (group: any[]) => group[0].lecture

const courseTitle = (course: any) => {
  if (course.version > 1) {
    return `${course.title} v${course.version}`
  } else {
    return course.title
  }
}

const lectureTitle = (assessment: any) => {
  const sectionNumber = assessment.section
    ? getSectionOverallNumber(assessment.section.id, assessment.course) + 1
    : null
  const moduleNumber = assessment.module.customNumber || assessment.module.number
  const lectureNumber = assessment.lecture.customNumber || assessment.lecture.number

  if (sectionNumber || sectionNumber === 0) {
    return `S${sectionNumber} M${moduleNumber} L${lectureNumber}`
  } else {
    return `M${moduleNumber} L${lectureNumber}`
  }
}

const showGroup = (group: any[]) => filterAssessmentWithSubmissions(group).length

const handleClick = (submission: any) => {
  const base = getTutorUIUrl()

  const status = getSubmissionStatus(submission)
  const permitted = [SubmissionStatus.GRADED, SubmissionStatus.DECLINED, SubmissionStatus.SUBMITTED]

  if (permitted.includes(status)) {
    const url = base + '/submission/' + submission.id

    window.open(url, '_blank').focus()
  }
}
</script>

<template>
  <div class="bound-assessments">
    <div class="bound-assessments__header">
      <bind-icon class="bound-assessments__icon" />
      <div class="bound-assessments__header-row" />
    </div>

    <div
      class="bound-assessments__course"
      v-for="courseGroup of groupedByCourse(assessment.bound)"
      :key="course(courseGroup).id"
    >
      <template v-if="showGroup(courseGroup)">
        <p class="bound-assessments__course-title">
          {{ courseTitle(course(courseGroup)) }}
        </p>

        <div
          class="bound-assessments__lecture"
          v-for="lectureGroup of groupedByLecture(courseGroup)"
          :key="lecture(lectureGroup).id"
        >
          <template v-if="showGroup(lectureGroup)">
            <p class="bound-assessments__lecture-title">
              {{ lectureTitle(lectureGroup[0]) }}
            </p>

            <div
              class="bound-assessments__assessment"
              v-for="assessment of lectureGroup"
              :key="assessment.id"
            >
              <submission-homework-view
                v-for="submission of assessment.submissions"
                class="bound-assessments__submission"
                :key="submission.id"
                :assessment="assessment"
                :submission="submission"
                @click.stop="() => handleClick(submission)"
              />

              <div class="bound-assessments__assessment-delimiter" />
            </div>
          </template>
        </div>
      </template>
    </div>
  </div>
</template>

<style scoped lang="scss">
.bound-assessments {
  &__header {
    display: flex;

    &-row {
      flex-grow: 1;
      height: 8px;
      margin-left: 0.25rem;

      border-bottom: 2px solid rgb(143, 96, 178);
    }
  }

  &__icon {
    width: 16px;
    height: 16px;
  }

  &__course {
    padding-top: 0.25rem;

    &-title {
      font-weight: 900;
    }
  }

  &__lecture {
    padding-left: 0.25rem;

    &-title {
      font-size: 0.7rem;
      font-weight: 700;
    }
  }

  &__assessment {
    display: flex;
    flex-direction: column;

    &-delimiter {
      width: 80%;
      height: 0.01px;
      margin-bottom: 0.5rem;

      align-self: center;

      border-top: 1px solid rgb(143, 96, 178);
    }

    &:last-child {
      .bound-assessments__assessment-delimiter {
        height: 0;

        border-top: none;
      }
    }
  }

  &__submission {
    margin-bottom: 0.5rem;
  }
}
</style>
