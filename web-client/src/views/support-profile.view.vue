<script setup lang="ts">
import UserCardView from './user-card.view.vue'
import LoaderView from '../components-ui/loader.view.vue'
import CertificatesView from '../views/certificates.view.vue'
import SettingsWindowView from '../views/settings-window.view.vue'

import { computed, PropType } from 'vue'
import { useDetailed } from '../composables/use-detailed'
import { useLoading, withLoading } from '../ui-state/use-loading.ui-state'
import { CertificateNode } from '../helpers/get-certificates'
import { EmailNode } from '../helpers/get-user-emails'

const props = defineProps({
  user: Object as PropType<any>,
  emails: Object as PropType<EmailNode[]>,
  certificates: Object as PropType<CertificateNode[]>,
  fetchDetailed: Function as PropType<() => void>
})

const [detailed, setDetailed] = useDetailed()
const [loading] = useLoading('FETCH_DETAILED')

const expandDetailed = () =>
  withLoading('FETCH_DETAILED', async () => {
    await props.fetchDetailed()

    setDetailed(true)
  })

const showCertificatesSection = computed(() => props.certificates.length)
const showDetailedClass = computed(() => (loading.value ? 'expand-detailed-btn--loading' : ''))
</script>

<template>
  <main>
    <section class="support-profile__section">
      <UserCardView :user="user" :emails="emails" />
      <button
        v-if="!detailed"
        :disabled="loading"
        class="expand-detailed-btn"
        :class="showDetailedClass"
        @click="expandDetailed"
      >
        <template v-if="!loading">
          {{ $t('common.showDetailed') }}
        </template>
        <template v-else>
          <LoaderView size="m" color="white" />
        </template>
      </button>
    </section>
    <section class="support-profile__section enrollments-section">
      <slot name="enrollments" />
    </section>
    <section v-if="showCertificatesSection" class="support-profile__section certificates-section">
      <div class="certificates-wrapper">
        <CertificatesView :certificates="certificates" />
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

  max-height: 55px;
  min-width: 155px;

  z-index: 100;

  &:disabled {
    opacity: 0.7;

    cursor: wait;
  }

  &--loading {
    padding: 0;
  }
}

.certificates-section {
  & .certificates-wrapper {
    border-top: 1px solid #d5d9de;
    padding-top: 2rem;
  }
}
</style>
