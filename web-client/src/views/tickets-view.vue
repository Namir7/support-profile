<script setup lang="ts">
import { computed, PropType } from 'vue'
import { TicketNode, TicketStatus } from '../helpers/get-tickets-result'
import { getDate } from '../utils/get-date-formatted'
import { getTutorUIUrl } from '../utils/get-tutor-ui-url'

const props = defineProps({
  tickets: Object as PropType<TicketNode[]>,
  expanded: Boolean
})

const MAX_VIEW = 5

const ticketsSizable = computed(() => {
  if (props.tickets.length > MAX_VIEW) {
    return props.expanded ? props.tickets : props.tickets.slice(0, MAX_VIEW)
  } else {
    return props.tickets
  }
})

const locationLabel = (ticket: TicketNode) =>
  ticket.section
    ? `${ticket.section.customNumber || ticket.section.number}.${
        ticket.module.customNumber || ticket.module.number
      }.${ticket.lecture.customNumber || ticket.lecture.number}`
    : `${ticket.module.customNumber || ticket.module.number}.${
        ticket.lecture.customNumber || ticket.lecture.number
      }`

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

// const toogleTitle = computed(() => (!expanded.value ? 'show all' : 'hide'))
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
          <span class="ticket__number bold"> {{ ticket.number }}:</span>
          <span class="ticket__location bold">
            {{ locationLabel(ticket) }}
          </span>

          <p class="ticket__status">
            {{ ticket.status }}
          </p>
        </div>

        <p class="ticket__date bold">
          {{ getDate(ticket.createdAt, { trim: true }) }}
        </p>
      </div>

      <p class="ticket__message">
        {{ ticket.message }}
      </p>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.bold {
  font-weight: bold;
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

    &::after {
      content: '';
      display: block;

      width: 10px;
      height: 10px;

      border-radius: 5px;

      position: absolute;
      right: -15px;
      top: 7px;
    }
  }

  &__number {
    font-size: 1.1rem;
    margin-right: 0.25rem;

    color: rgb(80, 162, 235);
  }

  &__date {
    margin-left: auto;
    margin-right: 0.5rem;
  }

  &__message {
    width: fit-content;
    padding: 0.5rem;

    background-color: #fff;
    border-radius: 15px;
  }

  &--draft {
    .ticket__status::after {
      background-color: rgb(10, 146, 180);
    }
  }

  &--new {
    .ticket__status::after {
      background-color: rgb(10, 146, 180);
    }
  }

  &--open {
    .ticket__status::after {
      background-color: #f9ca55;
    }
  }

  &--answered {
    .ticket__status::after {
      background-color: #4bb543;
    }
  }

  &--resolved {
    .ticket__status::after {
      background-color: #4bb543;
    }
  }
}
</style>
