<script setup lang="ts">
import CrossIcon from '../icons/cross.icon.vue'

import { watch } from 'vue'
import { useLectureDetail } from '../composables/use-lecture-detail'
import { useModal } from '../ui-state/use-modal.ui-state'

const [modal, setModal] = useModal()
const [_, __, clearLectureDetail] = useLectureDetail()

watch([modal], () => {
  if (modal) {
    document.querySelector('body').style.overflow = 'hidden'
  } else {
    document.querySelector('body').style.overflow = 'visible'
  }
})

const handleClose = () => {
  clearLectureDetail()

  setModal(false)
}
</script>

<template>
  <div class="modal-wrapper">
    <div class="modal">
      <button class="close-button" @click="handleClose">
        <CrossIcon class="close-icon" />
      </button>
      <div class="modal__content">
        <div id="modalContent" />
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.close-icon {
  width: 15px;
  height: 15px;
}

.close-button {
  position: absolute;

  top: 15px;
  right: 15px;

  background-color: white;
  border: none;
}

.modal {
  width: fit-content;
  margin-left: auto;
  margin-right: auto;
  padding: 2rem;

  position: relative;

  background-color: white;
  border-radius: 5px;

  &-wrapper {
    width: 100vw;
    height: 100vh;
    padding-top: 35vh;

    position: fixed;
    top: 0;
    left: 0;

    background-color: rgba(0, 0, 0, 0.2);
  }
}
</style>
