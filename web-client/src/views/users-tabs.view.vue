<script setup lang="ts">
import { PropType } from 'vue'
import { UserNode } from '../helpers/get-users'
import { useDetailed } from '../composables/use-detailed'

const props = defineProps({
  activeUserId: {
    type: String,
    required: true
  },
  users: {
    type: Object as PropType<UserNode[]>,
    required: true
  },
  setActive: {
    type: Function,
    required: true
  }
})

const LABEL_MAX_LENGHT = 17

const [_, setDetailed] = useDetailed()

const userTabClasses = (user: UserNode): string[] => {
  let active = ''

  const isActive = user.id === props.activeUserId

  if (isActive) {
    active = 'users-tab__tab--active'
  }

  return [active]
}

const handleClick = (id: string) => {
  setDetailed(false)

  props.setActive(id)
}

const tabLabel = (name: string) =>
  name.length > LABEL_MAX_LENGHT ? name.substring(0, LABEL_MAX_LENGHT - 3) + ' ..' : name
</script>

<template>
  <div class="users-tab">
    <div
      v-for="user in users"
      :key="user.id"
      class="users-tab__tab"
      :class="userTabClasses(user)"
      @click="handleClick(user.id)"
    >
      <span class="users-tab__tab-label">
        {{ tabLabel(user.name) }}
      </span>
    </div>
  </div>
</template>

<style scoped lang="scss">
::-webkit-scrollbar {
  height: 0px;
}

.users-tab {
  display: flex;
  flex-wrap: wrap;
  padding-top: 2rem;

  &__tab {
    max-width: 150px;
    min-width: 150px;
    padding: 0.25rem 0.5rem;
    margin-right: 0.1rem;
    margin-bottom: 0.25rem;

    background-color: #5226a3;
    // background-color: #0d99ff;
    opacity: 0.6;
    color: white;
    font-weight: 700;
    border-top-left-radius: 5px;
    border-top-right-radius: 5px;

    &-label {
      white-space: nowrap;
    }

    &--active {
      opacity: 1;
    }

    &:hover {
      cursor: pointer;
    }
  }
}
</style>
