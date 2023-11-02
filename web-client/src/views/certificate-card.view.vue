<script setup lang="ts">
import { defineProps } from 'vue'

const props = defineProps({
  cert: Object
})

const download = () => window.open(props.cert.url)
</script>

<template>
  <div class="certificate">
    <img class="certificate__img" :src="cert.url" :alt="cert.title" @click="download()" />
  </div>
</template>

<style lang="scss" scoped>
.certificate {
  width: fit-content;
  height: fit-content;

  margin: 1rem;

  box-shadow:
    0px 6px 14px -6px rgba(24, 39, 75, 0.12),
    0px 10px 32px -4px rgba(24, 39, 75, 0.1);

  cursor: alias;

  &__img {
    max-width: 400px;
    border-radius: 4px;
  }
}
</style>
