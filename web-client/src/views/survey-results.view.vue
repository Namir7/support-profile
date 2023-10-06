<script setup lang="ts">
import { PropType, ref } from 'vue'
import { AnswerNode, QuestionType } from '../helpers/assessments/get-surveys-result'

defineProps({
  surveys: Object as PropType<any[]>
})

const showAnswers = ref(false)

const handleClick = () => {
  showAnswers.value = !showAnswers.value
}

const submission = (survey) => survey.submissions[0]

const questionType = (answer: AnswerNode) => answer.question.type
</script>

<template>
  <div v-for="(survey, index) in surveys" :key="survey.id" class="survey">
    <div class="survey-title" @click="handleClick">
      <span class="survey-label upper">{{ $t('common.survey', 2) }} {{ index + 1 }}: </span>
      <span class="survey-value">{{ survey.title }}</span>
    </div>

    <ul v-if="showAnswers" class="survey-answers">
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

          <ul v-if="questionType(answer) === QuestionType.MULTICHOICE">
            <li v-for="subAnswer in answer.value" :key="subAnswer">
              <p class="survey-answer__value">{{ subAnswer }}</p>
            </li>
          </ul>

          <p
            v-if="questionType(answer) === QuestionType.SINGLE_CHOICE"
            class="survey-answer__value"
          >
            {{ answer.value }}
          </p>

          <p v-if="questionType(answer) === QuestionType.SHORT_ANSWER" class="survey-answer__value">
            {{ answer.value }}
          </p>
        </div>
      </li>
    </ul>
  </div>
</template>

<style lang="scss" scoped>
.upper {
  text-transform: capitalize;
}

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

  &__value {
    font-size: 0.9rem;
  }

  &__question {
    color: black;
    font-weight: 700;
    font-size: 0.9rem;
  }
}
</style>
