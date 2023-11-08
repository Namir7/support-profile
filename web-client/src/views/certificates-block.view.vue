<script setup lang="ts">
import CertificateCardView from '../views/certificate-card.view.vue'

import { computed, onMounted, PropType, ref } from 'vue'
import { CertificateNode, CertificateType } from '../helpers/get-certificates'
import { upper } from '../utils/upper'
import { useI18n } from 'vue-i18n'
import { locateBlocks, getRowSpaceY } from '../helpers-ui/locate-blocks.helper-ui'

const SHOW_ROWS = 2

const props = defineProps({
  certificates: Object as PropType<CertificateNode[]>,
  type: String as PropType<CertificateType>
})

const { t } = useI18n()

const shrinkContainer = ref(false)
const shrinkedHeight = ref(null)
const showAll = ref(false)

const containerStyle = computed(() => {
  if (shrinkContainer.value && !showAll.value) {
    return {
      height: `${shrinkedHeight.value}px`,
      overflowY: 'hidden'
    }
  } else {
    return {
      // height: `fit-content`,
      overflowY: 'auto'
    }
  }
})

onMounted(() => {
  setTimeout(() => {
    // TODO: remove
    const containerSelector = 'certificate-card-container-' + props.type
    const containerEl = document.getElementById(containerSelector)
    const blocks = locateBlocks(containerEl)

    console.log('blocks', blocks)

    if (blocks.length > SHOW_ROWS) {
      shrinkedHeight.value = getRowSpaceY(0, blocks) + getRowSpaceY(1, blocks)

      shrinkContainer.value = true
    } else {
      shrinkContainer.value = false
    }
  }, 100)
})

const show = () => {
  showAll.value = true
}

const title = upper(t(`certificates.${props.type}Certs`))
</script>

<template>
  <div class="certificates">
    <div class="certificates__subtitle-wrapper">
      <h3 class="certificates__subtitle">
        {{ title }}
      </h3>
    </div>
    <div :id="`certificate-card-container-${type}`" class="certificates__container" :style="containerStyle">
      <CertificateCardView v-for="cert in certificates" :key="cert.id" :cert="cert" />
    </div>
    <button v-if="shrinkContainer && !showAll" class="certificates__toogle-btn" @click="show">
      {{ upper($t('common.showAll')) }}
    </button>
  </div>
</template>

<style lang="scss" scoped>
.certificates {
  &__container {
    display: flex;
    justify-content: flex-start;
    flex-wrap: wrap;
  }

  &__subtitle {
    margin-bottom: 0.5rem;

    font-weight: bold;

    &-wrapper {
      display: flex;

      flex-direction: row;
    }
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
