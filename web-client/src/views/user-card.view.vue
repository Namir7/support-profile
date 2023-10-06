<script setup lang="ts">
import { PropType } from 'vue'
import { getDate } from '../utils/get-date-formatted'

defineProps({
  user: Object as PropType<any>
})
</script>

<template>
  <div class="user-card__header">
    <h1>{{ user.name }}</h1>
    <h3>{{ user.email }}</h3>
  </div>
  <div class="user-card__main">
    <div class="user-card__dates">
      <p class="user-card__dates-registered">
        {{ $t('userInfo.registered') }}: <span class="bold">{{ getDate(user.created) }}</span>
      </p>
      <p class="user-card__dates-last-seen">
        {{ $t('userInfo.lastSeen') }}:
        <span class="bold">{{ getDate(user.activity.modified) }}</span>
      </p>
    </div>

    <div class="user-card__counts">
      <div class="user-card__counts-item">
        <span class="user-card__counts-item-value">
          {{ user.viewedLecturesCount }}
        </span>
        <span class="user-card__counts-item-label"> {{ $t('userInfo.lecturesCount') }} </span>
      </div>
      <div class="user-card__counts-item">
        <span class="user-card__counts-item-value">
          {{ user.homeworksCount }}
        </span>
        <span class="user-card__counts-item-label"> {{ $t('userInfo.assessmentsCount') }} </span>
      </div>
      <div class="user-card__counts-item">
        <span class="user-card__counts-item-value">
          {{ user.forumMessagesCount }}
        </span>
        <span class="user-card__counts-item-label"> {{ $t('userInfo.forumCommentsCount') }} </span>
      </div>
      <div class="user-card__counts-item">
        <span class="user-card__counts-item-value">
          {{ user.notesCount }}
        </span>
        <span class="user-card__counts-item-label"> {{ $t('userInfo.notesCount') }} </span>
      </div>
      <div class="user-card__counts-item">
        <span class="user-card__counts-item-value">
          {{ user.surveysCount }}
        </span>
        <span class="user-card__counts-item-label"> {{ $t('userInfo.surveyCount') }} </span>
      </div>
      <div class="user-card__counts-item">
        <span class="user-card__counts-item-value">
          {{ user.webinarsCount }}
        </span>
        <span class="user-card__counts-item-label"> {{ $t('userInfo.webinarsCount') }} </span>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.bold {
  font-weight: bold;
}

.user-card {
  &__header {
    display: flex;

    flex-direction: column;

    padding-top: 1rem;
    padding-bottom: 1rem;
    border-bottom: 1px solid #d5d9de;

    & .get-detailed-button {
      margin-left: auto;
    }
  }

  &__main {
    display: grid;
    height: fit-content;

    padding-bottom: 2rem;
    padding-top: 2rem;

    grid-template-columns: minmax(250px, auto) minmax(250px, auto);
    column-gap: 1fr;
  }

  &__dates {
    grid-row: 1;

    .user-card__dates-registered {
      width: fit-content;
    }

    .user-card__dates-last-seen {
      width: fit-content;
    }
  }

  &__counts {
    display: flex;
    flex-wrap: nowrap;

    grid-row: 1;

    &-item {
      display: flex;
      flex-direction: column;
      margin-right: 2rem;

      &-value {
        text-align: center;

        font-size: 1.5rem;
      }

      &-label {
        text-align: center;
        line-height: 0.9rem;
        font-size: 1rem;

        white-space: pre-line;
      }
    }
  }
}

@media only screen and (max-width: 1024px) {
  .user-card {
    &__main {
      row-gap: 2rem;
    }

    &__counts {
      grid-row: 2;
    }
  }
}
</style>
