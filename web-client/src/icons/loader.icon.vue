<script setup lang="ts">
defineProps({
  width: {
    type: String,
    required: false,
    default: '25%'
  },
  height: {
    type: String,
    required: false,
    default: '25%'
  },
  fill: {
    type: String,
    required: false,
    default: '#8f60b2'
  }
})
</script>

<template>
  <svg
    class="loader"
    x="0px"
    y="0px"
    :style="{
      width,
      height
    }"
    viewBox="0 0 100 100"
    enable-background="new 0 0 0 0"
    xml:space="preserve"
  >
    <path
      d="M73,50c0-12.7-10.3-23-23-23S27,37.3,27,50 M30.9,50c0-10.5,8.5-19.1,19.1-19.1S69.1,39.5,69.1,50"
      :fill="fill"
    >
      <animateTransform
        attributeName="transform"
        attributeType="XML"
        type="rotate"
        dur="1s"
        from="0 50 50"
        to="360 50 50"
        repeatCount="indefinite"
      />
    </path>
  </svg>
</template>

<style lang="scss" scoped>
.loader {
  display: block;

  margin-left: auto;
  margin-right: auto;
}
</style>
