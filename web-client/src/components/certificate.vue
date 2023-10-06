<script setup lang="ts">
import CertificateCardView from '../views/certificate-card.view.vue'

defineProps({
  cert: Object
})

const mapCertificate = (certificate: any) => {
  const id = certificate.id
  const title = certificate.file.title

  const urlOrigin = certificate.file.url
  const url = urlOrigin.includes('original.pdf')
    ? urlOrigin.replace('original.pdf', '800xAUTO.png')
    : urlOrigin.replace('.pdf', '/800xAUTO.png')

  return {
    id,
    title,
    url
  }
}
</script>

<template>
  <CertificateCardView :cert="mapCertificate(cert)" />
</template>
