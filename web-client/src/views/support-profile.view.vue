<script setup lang="ts">
import UserCardView from './user-card.view.vue'

import { PropType } from 'vue'
import { useDetailed } from '../helpers/use-detailed'

const props = defineProps({
  user: Object as PropType<any>,
  certificates: Object as PropType<any[]>,
  fetchDetailed: Function as PropType<() => void>
})

const [detailed, showDeatiled] = useDetailed()

const expandDetailed = async () => {
  await props.fetchDetailed()

  showDeatiled()
}

const showCertificatesSection = !!props.certificates.length
</script>

<template>
  <main>
    <section class="support-profile__section">
      <UserCardView :user="user" />
      <button v-if="!detailed" class="expand-detailed-btn" @click="expandDetailed">
        {{ $t('userInfo.showDetailed') }}
      </button>
    </section>
    <section class="support-profile__section enrollments-section">
      <slot name="enrollments" />
    </section>
    <section v-if="showCertificatesSection" class="support-profile__section certificates-section">
      <h2>{{ $t('common.certificate', 2) }}</h2>
      <div class="certificates-container">
        <slot name="certificates" />
      </div>
    </section>
  </main>
</template>

<style lang="scss" scoped>
.expand-detailed-btn {
  border: 2px rgb(143, 96, 178) solid;
  border-radius: 3px;

  padding: 1rem;

  color: white;
  background-color: rgb(143, 96, 178);
  line-height: 1rem;
  font-size: 1.2rem;

  position: fixed;
  bottom: 1.5rem;
  right: 2rem;

  z-index: 100;
}

.certificates-section {
  & .certificates-container {
    display: flex;
    justify-content: flex-start;
    flex-wrap: wrap;
  }
}
</style>
