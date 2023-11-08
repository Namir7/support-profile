<script setup lang="ts">
import FileIcon from '../icons/file.icon.vue'

import { PropType, ref } from 'vue'
import { AnswerNode, QuestionType } from '../helpers/assessments/get-surveys-result'
import { upper } from '../utils/upper'
import { getLastSubmission } from '../helpers/get-last-submission'

defineProps({
  surveys: Object as PropType<any[]>
})

const showAnswers = ref([])

const handleClick = (index: number) => {
  showAnswers.value = toogleOpened(index, showAnswers.value)
}

const toogleOpened = (index: number, acc: number[]) => {
  const alreadyOpened = showAnswers.value.includes(index)

  if (alreadyOpened) {
    return acc.filter((i) => index !== i)
  } else {
    return [...acc, index]
  }
}

const opened = (index: number) => showAnswers.value.includes(index)

// get last submission
const submission = (survey) => getLastSubmission(survey)

const questionType = (answer: AnswerNode) => answer.question.type

const handleOpenFile = (url: string) => {
  window.open(url, '_blank').focus()
}
</script>

<template>
  <div>
    <div v-for="(survey, index) in surveys" :key="survey.id" class="survey">
      <div class="survey-title" @click="handleClick(index)">
        <span class="survey-label">{{ upper($t('common.survey', 1)) }} {{ index + 1 }}: </span>
        <span class="survey-value">{{ survey.title }}</span>
      </div>

      <ul v-if="opened(index)" class="survey-answers">
        <li
          class="survey-answer"
          v-for="(answer, index) in submission(survey).answers"
          :key="answer.id"
        >
          <div class="survey-answer__index-wrapper">
            <span class="survey-answer__index">{{ index + 1 }}</span>
          </div>
          <div>
            <p class="survey-answer__question">{{ answer.question.title }}</p>

            <p
              v-if="questionType(answer) === QuestionType.SINGLE_CHOICE"
              class="survey-answer__value"
            >
              {{ answer.value }}
            </p>

            <ul v-if="questionType(answer) === QuestionType.MULTICHOICE">
              <li v-for="subAnswer in answer.value" :key="subAnswer">
                <p class="survey-answer__value">{{ subAnswer }}</p>
              </li>
            </ul>

            <p v-if="questionType(answer) === QuestionType.RATE" class="survey-answer__value">
              {{ answer.value }}
            </p>

            <p v-if="questionType(answer) === QuestionType.TRUE_FALSE" class="survey-answer__value">
              {{ answer.value }}
            </p>

            <p
              v-if="questionType(answer) === QuestionType.SHORT_ANSWER"
              class="survey-answer__value"
            >
              {{ answer.value }}
            </p>

            <ul v-if="questionType(answer) === QuestionType.FILE_UPLOAD">
              <p class="survey-answer__value">
                {{ answer.value }}
              </p>
              <li
                v-for="file in answer.files"
                :key="file.id"
                class="survey-answer__file"
                @click.stop="() => handleOpenFile(file.url)"
              >
                <FileIcon class="survey-answer__file-icon" />
                <a class="survey-answer__file-label">
                  {{ file.name }}
                </a>
              </li>
            </ul>
          </div>
        </li>
      </ul>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.survey-title {
  display: flex;
  margin-bottom: 0.5rem;

  &:hover {
    cursor: pointer;
  }

  .survey-label {
    margin-right: 0.5rem;

    font-weight: 600;
    font-size: 0.95rem;
    color: rgb(143, 96, 178);
  }

  .survey-value {
    color: black;
    font-weight: 700;
    font-size: 0.95rem;
  }
}

.survey {
  margin-top: 1.5rem;
  margin-bottom: 1.5rem;
}

.survey-answer {
  display: flex;
  margin-bottom: 10px;

  padding-right: 20px;
  padding-left: 20px;
  padding-top: 16px;
  padding-bottom: 16px;

  background-color: rgb(245, 246, 247);

  border-radius: 1rem;

  &__index {
    font-size: 0.8rem;
    color: white;

    &-wrapper {
      display: flex;
      justify-content: center;
      align-items: center;

      flex-shrink: 0;

      width: 1rem;
      height: 1rem;
      padding: 0.2rem;
      margin-right: 1rem;

      background-color: rgb(143, 96, 178);
      border-radius: 50%;
    }
  }

  &__question {
    color: black;
    font-weight: 700;
    font-size: 0.9rem;
  }

  &__value {
    font-size: 0.9rem;
  }

  &__file {
    display: flex;
    align-items: center;

    margin-top: 0.5rem;

    &-icon {
      margin-right: 0.5rem;
    }

    &:hover {
      cursor: pointer;
    }

    &-label {
      text-decoration: none;

      color: black;

      &:hover {
        opacity: 0.75;
      }
    }
  }
}
</style>
