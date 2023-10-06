<script setup lang="ts">
const props = defineProps({
  progress: Number,
  showIndicator: {
    type: Boolean,
    required: false,
    default: false
  }
})

const offset = props.progress + '%'
</script>

<template>
  <div class="progress-bar" id="progressBar">
    <div class="success" id="progressBarSuccess" :style="{ width: offset }">
      <div class="pointer" />
    </div>
    <div v-if="showIndicator" class="indicator" :style="{ marginLeft: offset }">
      {{ progress }}%
    </div>
  </div>
</template>

<style lang="scss" scoped>
.progress-bar {
  height: 0.5rem;

  background-color: #ebeef5;
  border-radius: 5px;
}

.success {
  height: 100%;
  margin-bottom: 0.5rem;

  position: relative;

  border-radius: 5px;
  background-color: #389e0d;
}

.pointer {
  display: block;
  width: 0.5rem;
  height: 0.5rem;
  margin-left: auto;

  position: absolute;

  top: -5px;
  right: -5px;

  border-radius: 50%;
  border: 5px solid #43464b;
  background-color: #ebeef5;
}

.indicator {
  display: block;
  width: fit-content;

  position: relative;
  left: -10px;

  color: #43464b;
}
</style>
