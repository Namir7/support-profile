<script setup lang="ts">
import { PropType } from 'vue'
import { UserNode } from '../helpers/get-users'
import { useDetailed } from '../helpers/use-detailed'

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
        {{ user.name }}
      </span>
    </div>
  </div>
</template>

<style scoped lang="scss">
.users-tab {
  display: flex;
  padding-top: 2rem;

  &__tab {
    max-width: 250px;
    padding: 0.25rem 0.5rem;
    margin-right: 0.1rem;

    background-color: #5226a3;
    opacity: 0.75;
    color: white;
    border-top-left-radius: 5px;
    border-top-right-radius: 5px;

    &--active {
      opacity: 1;
    }

    &:hover {
      cursor: pointer;
    }
  }
}
</style>
