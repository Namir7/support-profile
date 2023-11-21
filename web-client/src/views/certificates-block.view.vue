<script setup lang="ts">
import CertificateCardView from '../views/certificate-card.view.vue'

import { onMounted, PropType, ref } from 'vue'
import { CertificateNode, CertificateType } from '../helpers/get-certificates'
import { upper } from '../utils/upper'
import { useI18n } from 'vue-i18n'

const SHOW_ROWS = 2

const props = defineProps({
  certificates: Object as PropType<CertificateNode[]>,
  type: String as PropType<CertificateType>
})

const { t } = useI18n()

const overflowing = ref(false)
const showAll = ref(false)

const containerClasses = () => {
  let size = ''

  if (overflowing.value && !showAll.value) {
    size = 'certificates__container--trimmed'
  } else {
    size = 'certificates__container--full'
  }

  return [size]
}

onMounted(() => {
  const containerEl = document.getElementById(`certs-container-${props.type}`)

  const rowsLength = window.getComputedStyle(containerEl).gridTemplateRows.split(' ').length

  if (rowsLength > SHOW_ROWS) {
    overflowing.value = true
  }
})

const show = () => {
  showAll.value = true
}

const title = upper(t(`certificates.${props.type}Certs`))
</script>

<template>
  <div class="certificates">
    <h3 class="certificates__subtitle">
      {{ title }}
    </h3>
    <div
      class="certificates__container"
      :id="`certs-container-${type}`"
      :style="gridControllerStyle"
      :class="containerClasses()"
    >
      <div v-for="cert in certificates" :key="cert.id" class="certificates-item-wrapper">
        <CertificateCardView class="certificates-item" :cert="cert" />
      </div>
    </div>
    <button v-if="overflowing && !showAll" class="certificates__toogle-btn" @click="show">
      {{ upper($t('common.showAll')) }}
    </button>
  </div>
</template>

<style lang="scss" scoped>
.certificates {
  &__container {
    display: grid;
    grid-template-columns: repeat(auto-fill, 450px);

    &--trimmed {
      grid-template-rows: repeat(v-bind(SHOW_ROWS), 1fr);
      grid-auto-rows: 0;
      overflow-y: hidden;
    }

    &--full {
      grid-template-rows: 'repeat(auto, 1fr)';
    }
  }

  &-item {
    &-wrapper {
      padding: 25px;
    }
  }

  &__subtitle {
    margin-bottom: 0.5rem;

    font-weight: bold;
  }

  &__toogle-btn {
    display: block;

    margin-top: 1rem;
    margin-left: auto;
    margin-right: auto;

    padding: 0.5rem 1.5rem;

    border: none;
    border-radius: 7px;
    background-color: rgb(134, 84, 205);
    color: #fff;
  }
}
</style>
