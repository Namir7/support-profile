<script setup lang="ts">
import CertificatesBlockView from './certificates-block.view.vue'

import { PropType } from 'vue'
import { CertificateNode, CertificateType } from '../helpers/get-certificates'

const props = defineProps({
  certificates: Object as PropType<CertificateNode[]>
})

const courseCerts = props.certificates.filter(({ type }) => type === CertificateType.COURSE)

const webinarCerts = props.certificates.filter(({ type }) => type === CertificateType.WEBINAR)
</script>

<template>
  <div class="certificates">
    <div v-if="courseCerts.length">
      <CertificatesBlockView :certificates="courseCerts" :type="CertificateType.COURSE" />
    </div>
    <div v-if="webinarCerts.length">
      <CertificatesBlockView :certificates="webinarCerts" :type="CertificateType.WEBINAR" />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.certificates {
  display: flex;
  flex-direction: column;

  margin-bottom: 2.5rem;
}
</style>
