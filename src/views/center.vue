<template>
  <div id="center">
    <div class="chart-container">
      <centerTreemap />
    </div>
  </div>
</template>

<script>
/* eslint-disable */
import centerTreemap from '@/components/echart/centerTreemap';

export default {
  components: {
    centerTreemap
  }
}
</script>

<style lang="scss" scoped>
#center {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}

.chart-container {
  width: 95%;
  height: 95%;
  background: rgba(0, 0, 0, 0.1);
  border-radius: 10px;
  padding: 10px;
}
</style>
