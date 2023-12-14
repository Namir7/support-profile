<script setup lang="ts">
import StarIcon from '../icons/star-icon.vue'

import { defineProps, inject, PropType, Ref } from 'vue'
import { LectureDetail, useLectureDetail } from '../composables/use-lecture-detail'
import { CourseStructure } from '../helpers/get-course-structure'
import { useModal } from '../ui-state/use-modal.ui-state'
import { getLectureStatus, LectureStatus } from '../helpers/get-lecture-status'
import { getSectionRequired, SectionRequired } from '../helpers/get-section-required'
import { useMeUser } from '../composables/use-me-user'

const REQUIRED_PERMISSION = 'SUPPORT_MANAGE'

defineProps({
  structure: Object as PropType<CourseStructure>
})

const lectureProgress = inject<Ref<any[]>>('lectureProgress')

const [_modal, setModal] = useModal()
const [_lectureDetail, setLectureDetail] = useLectureDetail()
const [meUser] = useMeUser()

const canChangeLectureDetail = meUser.value.permissions.includes(REQUIRED_PERMISSION)

const moduleLabel = (index) => `M${index}`

const sectionClassess = (section): string[] => {
  let requiredClass = ''

  const required = getSectionRequired(section)

  switch (required) {
    case SectionRequired.REQUIRED:
      requiredClass = 'course-progress__section--required'
      break
    case SectionRequired.NON_REQUIRED:
      requiredClass = 'course-progress__section--non-required'
      break
  }

  return [requiredClass]
}

const lectureStatus = (lectureId: string) => getLectureStatus(lectureId, lectureProgress.value)

const lectureClasses = (lecture): string[] => {
  let progressClass = ''
  let requiredClass = ''

  const progressStatus = lectureStatus(lecture.id)

  switch (progressStatus) {
    case LectureStatus.NOT_STARTED:
      progressClass = 'course-progress__lecture--not-started'
      break
    case LectureStatus.IN_PROGRESS:
      progressClass = 'course-progress__lecture--in-progress'
      break
    case LectureStatus.SUCCESS:
      progressClass = 'course-progress__lecture--success'
      break
    case LectureStatus.FAILED:
      progressClass = 'course-progress__lecture--failed'
      break
  }

  requiredClass = lecture.required
    ? 'course-progress__lecture--required'
    : 'course-progress__lecture--non-required'

  return [progressClass, requiredClass]
}

const openLectureDetailModal = (value: LectureDetail) => {
  if (canChangeLectureDetail) {
    setLectureDetail(value)
    setModal(true)
  }
}

const lecturesExist = (module) => module.lectures.length
const modulesExist = (section) => section.modules.length

const activeAndPublished = (modules: any[]) =>
  modules.filter(({ active, published }) => active && published)
</script>

<template>
  <div class="course-progress">
    <div v-for="section in structure.sections" :key="section.id" class="course-progress__section">
      <div
        v-if="modulesExist(section) && activeAndPublished(section.modules).length"
        :class="sectionClassess(section)"
      >
        <div class="course-progress__section-title-wrapper">
          <StarIcon
            v-if="getSectionRequired(section) === SectionRequired.NON_REQUIRED"
            class="course-progress__section-non-required-icon"
          />
          <p class="course-progress__section-title">{{ section.title }}</p>
        </div>
        <div class="course-progress__section-content">
          <div
            v-for="module in activeAndPublished(section.modules)"
            :key="module.id"
            class="course-progress__module"
          >
            <div v-if="lecturesExist(module)">
              <p class="course-progress__module-label">{{ moduleLabel(module.number) }}</p>
              <div class="course-progress__section-content">
                <div
                  v-for="lecture in module.lectures"
                  :key="lecture.id"
                  class="course-progress__lecture"
                  :class="lectureClasses(lecture)"
                  @click="
                    openLectureDetailModal({
                      lectureId: lecture.id,
                      lectureStatus: lectureStatus(lecture.id)
                    })
                  "
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
::-webkit-scrollbar {
  height: 7px;
}

::-webkit-scrollbar-track {
  background: #f1f1f1;
  width: 5px;
  background: white;
}

::-webkit-scrollbar-thumb {
  height: 7px;
  background: rgb(134, 84, 205);
  border-radius: 5px;
}

::-webkit-scrollbar-thumb:hover {
  background: rgb(134, 84, 205);
  height: 7px;
  box-shadow: inset 0 0 5px grey;
}

.course-progress {
  display: flex;
  height: 6rem;
  padding-bottom: 0.5rem;
  overflow-x: auto;

  &__section {
    margin-right: 1rem;

    &-non-required-icon {
      margin-right: 0.25rem;
    }

    &-title {
      font-size: 0.7rem;
      font-weight: 700;
      white-space: nowrap;

      &-wrapper {
        display: flex;
        align-items: center;

        margin-bottom: 1rem;
        padding-bottom: 0.5rem;

        position: relative;
        border-bottom: 1px solid #d5d9de;

        &::after {
          content: '';
          position: absolute;
          bottom: -5px;
          left: 0;
          width: 100%;
          height: 5px;
          border-left: 1px solid #d5d9de;
          border-right: 1px solid #d5d9de;
        }
      }
    }

    &-content {
      display: flex;
    }

    &--non-required > &-title-wrapper > &-title {
      color: rgb(134, 84, 205);
    }

    // &--non-required > &-title-wrapper {
    //   border-bottom: 1px solid rgb(134, 84, 205);
    // }

    // &--non-required > &-title-wrapper {
    //   &::after {
    //     border-left: 1px solid rgb(134, 84, 205);
    //     border-right: 1px solid rgb(134, 84, 205);
    //   }
    // }
  }

  &__module {
    margin-right: 1rem;

    &-label {
      margin-bottom: 0.5rem;

      font-size: 0.8rem;
      font-weight: 500;
      color: #bdbdbd;
    }

    &-content {
      display: flex;
    }

    margin-right: 0.5rem;
  }

  &__lecture {
    margin-right: 2px;

    align-self: center;

    background-color: #d5d9de;

    &:hover {
      cursor: pointer;
    }

    &--required {
      width: 12px;
      height: 10px;

      border-radius: 1px;
    }

    &--non-required {
      width: 10px;
      height: 10px;

      border-radius: 50%;
    }

    &--not-started {
      background-color: #d5d9de;
    }

    &--in-progress {
      background-color: #f9ca55;
    }

    &--success {
      background-color: #62ba12;
    }

    &--failed {
      background-color: #f63c4e;
    }
  }
}

.course-progress__lecture--success.course-progress__lecture--non-required {
  background-color: rgb(134, 84, 205);
}
</style>
