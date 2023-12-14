<script setup lang="ts">
import { PropType } from 'vue'
import { EmailNode } from '../helpers/get-user-emails'
import { getDateNumeric } from '../utils/get-date-formatted'

defineProps({
  emails: Object as PropType<EmailNode[]>
})

const dateLabel = (email: EmailNode): string => {
  if (email.to) {
    return ` / ${getDateNumeric(email.to)}`
  } else {
    return ''
  }
}
</script>

<template>
  <div class="emails">
    <li v-for="email of emails" :key="email.email" class="emails-item">
      <span class="email-value">
        {{ email.email }}
      </span>
      <div>
        <span class="email__date"> {{ dateLabel(email) }} </span>
      </div>
    </li>
  </div>
</template>

<style lang="scss" scoped>
.emails {
  margin-top: 1rem;
  padding-left: 1rem;

  border-left: 2px solid rgb(143, 96, 178);

  &-item {
    display: flex;

    margin-bottom: 0.5rem;

    list-style-type: none;
  }
}

.email-value {
  margin-right: 0.25rem;
  font-weight: 900;
}

.email__date {
  font-size: 0.75rem;
}
</style>
