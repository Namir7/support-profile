<script setup lang="ts">
import Modal from './views/modal.view.vue'
import SupportProfile from './components/support-profile.vue'
import ErrorPage from './views/error-page.view.vue'
import LoaderIcon from './icons/loader.icon.vue'

import { useModal } from './ui-state/use-modal.ui-state'
import { useError } from './composables/use-error.composable'

const [modal] = useModal()
const [error] = useError()
</script>

<template>
  <Suspense>
    <SupportProfile v-if="!error" />

    <template #fallback>
      <LoaderIcon />
    </template>
  </Suspense>

  <Modal v-show="modal.opened" />
  <ErrorPage v-if="error" />
</template>
