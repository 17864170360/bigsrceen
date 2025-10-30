<template>
  <div id="centerRight2">
    <div class="bg-color-black">
      <div class="ranking">
         <div class="d-flex">
          <span class="text mx-2">利用人次/件次</span>
        </div>
        <centerRightChart class="chart_style"/>
      </div>
    </div>
  </div>
</template>

<script>
import centerRightChart from '@/components/myChart'
export default {
  data() {
    return {
    }
  },
   components: {
  centerRightChart
  }
}
</script>

<style lang="scss" scoped>
$box-height:100%;
$box-width: 100%;

#centerRight2 {
  padding: 16px;
  // padding-top: 20px;
  height: $box-height;
  width: $box-width;
  border-radius: 5px;

  .bg-color-black {
    height:85%;
    border-radius: 10px;
  }

  .text {
    font-size: 16px;
    color: aqua;
  }
  .chart_style{
    width: 100%;
    height: 100%;
  }


  .ranking {
    padding: 10px;
    width: 98%;
    height: 100%;
    .dv-scr-rank-board {
      height: 80%;
    }
  }
}
</style>
