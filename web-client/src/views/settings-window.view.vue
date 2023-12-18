<script setup lang="ts">
import GearIcon from '../icons/gear.icon.vue'

import { ref } from 'vue'

const windowOpened = ref(false)

const handleMouseOver = () => {
  windowOpened.value = true
}

const handleMouseLeave = () => {
  windowOpened.value = false
}

const windowClasses = () => {
  let hidden = ''

  if (!windowOpened.value) {
    hidden = 'settings-window--hidden'
  }

  return [hidden]
}
</script>

<template>
  <div class="settings">
    <gear-icon class="settings-icon" @mouseover="() => handleMouseOver()" />
    <div class="settings-window" :class="windowClasses()" @mouseleave="() => handleMouseLeave()">
      <div class="settings-window__field">
        <input class="settings-window__field-input" type="checkbox" />
        <p class="settings-window__field-label">Show bound homeworks</p>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.settings {
  position: fixed;

  width: fit-content;
  height: fit-content;

  background: #000;

  z-index: 20;

  &-icon {
    width: 2rem;
    height: 2rem;

    position: fixed;
    top: 2rem;
    right: 3rem;

    z-index: 30;

    transition: transform 0.3s ease-in-out;

    &:hover {
      cursor: pointer;
      transform: rotate(90deg);
    }
  }

  &-window {
    padding-left: 1rem;
    padding-bottom: 1rem;
    padding-top: 0.6rem;
    padding-right: 6rem;

    position: fixed;
    top: 1.5rem;
    right: 2.5rem;

    background: #fff;
    border-radius: 5px;
    z-index: 10;

    box-shadow:
      0px 6px 14px -6px rgba(24, 39, 75, 0.12),
      0px 10px 32px -4px rgba(24, 39, 75, 0.1);

    transition: opacity 0.3s ease-in-out;

    &--hidden {
      opacity: 0;
    }

    &__field {
      display: flex;
      align-items: center;

      &-label {
        margin-left: 1rem;
      }
    }
  }
}

@media only screen and (max-width: 1024px) {
  .settings {
    &-icon {
      right: 1rem;
    }

    &-window {
      right: 0.5rem;
    }
  }
}
</style>
