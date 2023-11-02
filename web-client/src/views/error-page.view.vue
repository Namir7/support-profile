<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useError } from '../composables/use-error.composable'
import { upper } from '../utils/upper'

const { t } = useI18n()
const [error] = useError()

// @ts-ignore
const message = upper(t(`error.${error.value.message}`))
</script>

<template>
  <main class="error-page">
    <h1>{{ upper($t('common.errorLabel')) }}</h1>
    <p>{{ message }}</p>
  </main>
</template>

<style scoped lang="scss">
.error-page {
  padding-top: 1rem;
  padding-left: 1rem;
}
</style>