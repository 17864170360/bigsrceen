<template>
  <div id="centerLeft1">
    <div class="bg-color-black">
      <div class="d-flex pt-2 pl-2">
        <div class="title-flex">
          <div class="text mx-2">库房上架占比</div>
          <!-- <div class="text">403库房</div> -->
        </div>
      </div>
      <div class="d-flex jc-center">
        <bottomLeftPieChart class="chart_style" />
      </div>
    </div>
  </div>
</template>

<script>
import bottomLeftPieChart from '@/components/bottomChart/leftChart'
export default {
  data() {
    return {
   
    }
  },
  components: {
    bottomLeftPieChart
  },
  mounted() {
  },
  methods: {
  }
}
</script>

<style lang="scss" scoped>
$box-width: 100%;
$box-height: 100%;

#centerLeft1 {
  padding: 16px;
  height: $box-height;
  width: $box-width;
  border-radius: 10px;
  .title-flex{
    display: flex;
    justify-content: space-between;
    width: 90%;
    div{
      // width: 20%;
    }
  }
  .bg-color-black {
    height: 100%;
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

  .dv-dec-3 {
    position: relative;
    width: 100px;
    height: 20px;
    top: -3px;
  }

  .bottom-data {
    .item-box {
      & > div {
        padding-right: 5px;
      }
      font-size: 14px;
      float: right;
      position: relative;
      width: 50%;
      color: #d3d6dd;
      .dv-digital-flop {
        width: 120px;
        height: 30px;
      }
      // 金币
      .coin {
        position: relative;
        top: 6px;
        font-size: 20px;
        color: #ffc107;
      }
      .colorYellow {
        color: yellowgreen;
      }
      p {
        text-align: center;
      }
    }
  }
}
</style>
