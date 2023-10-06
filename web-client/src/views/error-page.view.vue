<script setup lang="ts">
import { useError } from '../composables/use-error.composable'

const [error] = useError()
</script>

<template>
  <main>
    <h1>{{ $t('error.commonMessage') }}</h1>
    <h2>{{ error }}</h2>
  </main>
</template>
