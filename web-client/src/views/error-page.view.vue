<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useError } from '../composables/use-error.composable'

const { t } = useI18n()
const [error] = useError()

// @ts-ignore
const message = t(`error.${error.value.message}`)
</script>

<template>
  <main>
    <h1>{{ $t('common.errorLabel') }}</h1>
    <p>{{ message }}</p>
  </main>
</template>
