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

    // registered_block / gap / counts_block
    grid-template-columns: minmax(250px, auto) minmax(1rem, 1fr) minmax(250px, auto);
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

    justify-content: space-evenly;

    grid-column: 3;
    grid-row: 1;

    &-item {
      display: flex;
      flex-direction: column;
      margin-right: 2rem;

      &:last-child {
        margin-right: 0;
      }

      &-value {
        text-align: center;

        font-size: 1.5rem;
      }

      &-label {
        text-align: center;
        line-height: 0.9rem;
        font-size: 0.9rem;

        white-space: pre-line;
      }
    }
  }
}

@media only screen and (max-width: 1024px) {
  .user-card {
    &__main {
      grid-template-columns: minmax(250px, auto);

      column-gap: 0;
      row-gap: 1rem;
    }

    &__counts {
      grid-column: 1;
      grid-row: 2;

      justify-content: start;
    }
  }
}

@media only screen and (max-width: 750px) {
  .user-card {
    &__counts {
      justify-content: space-evenly;

      &-item {
        &-label {
          font-size: 0.75rem;
        }
      }
    }
  }
}
</style>
