<script setup lang="ts">
import FileIcon from '../icons/file.icon.vue'
import ImageIcon from '../icons/image.icon.vue'

import { computed, PropType, inject, type Ref } from 'vue'
import { TicketNode, TicketStatus } from '../helpers/get-tickets-result'
import { getDate } from '../utils/get-date-formatted'
import { getSectionOverallNumber } from '../helpers/get-section-number'
import { getTutorUIUrl } from '../utils/get-tutor-ui-url'
import { upper } from '../utils/upper'
import { useI18n } from 'vue-i18n'

const props = defineProps({
  tickets: Object as PropType<TicketNode[]>,
  courseId: String,
  expanded: Boolean,
  maxItems: Number
})

const { t } = useI18n()

const courses = inject<Ref<any>>('courses')

const ticketsSizable = computed(() => {
  if (props.tickets.length > props.maxItems && !props.expanded) {
    return props.tickets.slice(0, props.maxItems)
  } else {
    return props.tickets
  }
})

const course = courses.value.find((course) => course.id === props.courseId)

const locationLabel = (ticket: TicketNode) => {
  const lectureNumber = ticket.lecture?.customNumber || ticket.lecture?.number
  const moduleNumber = ticket.module?.customNumber || ticket.module?.number

  if (ticket.section && ticket.module && ticket.lecture) {
    const sectionNumber = getSectionOverallNumber(ticket.section.id, course) + 1

    return `${sectionNumber}.${moduleNumber}.${lectureNumber}`
  } else if (ticket.module && ticket.lecture) {
    return `${moduleNumber}.${lectureNumber}`
  } else {
    return ''
  }
}

const ticketClasses = (ticket: TicketNode): string[] => {
  let statusClass = ''

  switch (ticket.status) {
    case TicketStatus.DRAFT:
      statusClass = 'ticket--draft'
      break
    case TicketStatus.NEW:
      statusClass = 'ticket--new'
      break
    case TicketStatus.ANSWERED:
      statusClass = 'ticket--answered'
      break
    case TicketStatus.OPEN:
      statusClass = 'ticket--open'
      break
    case TicketStatus.REOPEN:
      statusClass = 'ticket--open'
      break
    case TicketStatus.RESOLVED:
      statusClass = 'ticket--resolved'
      break
    case TicketStatus.AUTORESOLVED:
      statusClass = 'ticket--resolved'
      break
  }

  return [statusClass]
}

const handleOpen = (ticket: TicketNode) => {
  const base = getTutorUIUrl()

  const url = base + '/tickets/' + ticket.id

  window.open(url, '_blank').focus()
}

const statusLabel = (status: TicketStatus) => upper(t('tickets.' + status))

const showLectureDeleted = (ticket: TicketNode) => ticket.sourceDeleted
const showLectureInactive = (ticket: TicketNode) => !ticket.lecture?.active
const showModuleInactive = (ticket: TicketNode) => !ticket.module?.active

const LECTURE_DELETED_LABEL = `${t('common.lecture')} ${t('common.deleted')}`
const LECTURE_INACTIVE_LABEL = `${t('common.lecture')} ${t('common.inactive')}`
const MODULE_INACTIVE_LABEL = `${t('common.module')} ${t('common.inactive')}`
</script>

<template>
  <div>
    <div
      v-for="ticket of ticketsSizable"
      :key="ticket.id"
      class="ticket"
      :class="ticketClasses(ticket)"
      @click="() => handleOpen(ticket)"
    >
      <div class="ticket__info">
        <div>
          <span class="ticket__number bold"> {{ ticket.number }}</span>

          <span v-if="!ticket.sourceDeleted" class="ticket__location bold">
            {{ locationLabel(ticket) }}
          </span>

          <p class="ticket__status">
            {{ statusLabel(ticket.status) }}
          </p>
        </div>

        <div class="ticket__additional">
          <p class="ticket__date bold">
            {{ getDate(ticket.createdAt, { trim: true }) }}
          </p>

          <p v-if="showLectureDeleted(ticket)" class="ticket__deleted-label upper">
            {{ LECTURE_DELETED_LABEL }}
          </p>

          <p
            v-else-if="showModuleInactive(ticket)"
            class="ticket__inactive-label ticket__inactive-label--module upper"
          >
            {{ MODULE_INACTIVE_LABEL }}
          </p>

          <p
            v-else-if="showLectureInactive(ticket)"
            class="ticket__inactive-label ticket__inactive-label--lecture upper"
          >
            {{ LECTURE_INACTIVE_LABEL }}
          </p>
        </div>
      </div>

      <p v-if="ticket.message.length" class="ticket__message" v-html="ticket.message" />

      <div v-if="ticket.includesImage" class="ticket__attachment">
        <image-icon class="ticket__attachment-icon" />
        <span class="ticket__attachment-label">
          {{ upper($t('tickets.imageAttached')) }}
        </span>
      </div>

      <div v-if="ticket.includesFile" class="ticket__attachment">
        <file-icon class="ticket__attachment-icon" />
        <span class="ticket__attachment-label">
          {{ upper($t('tickets.fileAttached')) }}
        </span>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.bold {
  font-weight: bold;
}

.upper {
  text-transform: uppercase;
}

.show-all-btn {
  background-color: #fff;
  border: none;
}

.ticket {
  width: 650;
  max-width: 700px;
  min-width: 300px;

  margin-bottom: 1rem;
  padding: 1rem;

  background-color: rgb(245, 246, 247);
  border-radius: 15px;

  &:hover {
    cursor: pointer;
  }

  &__info {
    display: flex;

    margin-bottom: 1rem;
  }

  &__location {
    font-size: 0.95rem;
  }

  &__status {
    position: relative;

    width: fit-content;
    height: fit-content;

    padding: 0.1rem 0.35rem;
    border-radius: 5px;
    font-size: 0.8rem;
    color: #fff;
  }

  &__number {
    display: inline-block;

    margin-right: 0.25rem;
    margin-bottom: 0.25rem;

    font-size: 1.1rem;
    color: rgb(80, 162, 235);
  }

  &__additional {
    margin-left: auto;
    margin-right: 0.5rem;
  }

  &__inactive-label,
  &__deleted-label {
    margin-top: 0.25rem;

    color: #f63c4e;
  }

  &__message {
    width: fit-content;
    padding: 0.5rem;

    background-color: #fff;
    border-radius: 15px;
  }

  &__attachment {
    display: flex;
    align-items: center;
    flex-direction: row;

    margin-top: 1rem;
    padding-left: 0.25rem;

    &-icon {
      margin-right: 0.5rem;
    }
  }

  &--draft {
    .ticket__status {
      background-color: #bdbdbd;
    }
  }

  &--new {
    .ticket__status {
      background-color: #d1613a;
    }
  }

  &--open {
    .ticket__status {
      background-color: #d1613a;
    }
  }

  &--answered {
    .ticket__status {
      background-color: #d1613a;
    }
  }

  &--resolved {
    .ticket__status {
      background-color: #148000;
    }
  }
}
</style>
