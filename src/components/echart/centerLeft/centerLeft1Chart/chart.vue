<template>
  <div>
    <Echart :options="options" id="centreLeft1Chart" height="240px" width="100%"></Echart>
  </div>
</template>

<script>
import Echart from '@/common/echart'
export default {
  data() {
    return {
      options: {},
    };
  },
  components: {
    Echart,
  },
  props: {
    cdata: {
      type: Object,
      default: () => ({})
    },
  },
  watch: {
    cdata: {
      handler(newData) {
        this.options = {
          backgroundColor: '#10162a',
          tooltip: {
            trigger: 'item',
            formatter: "{a} <br/>{b}: {c} ({d}%)",

          },
          legend: {

            orient: 'vertical',
            x: 'right',
            left: '70%', // 距离容器左侧 10%
            top: '20%',
            itemWidth: 14,
            itemHeight: 14,
            align: 'left',
            data: newData.xData,
            textStyle: {
              color: '#fff'
            }
          },
          series: [
            {
              name: '指标',
              center: ['30%', '60%'],
              type: 'pie',
              radius: ['42%', '55%'],
              color: ['#d74e67', '#0092ff', '#eba954', '#21b6b9', '#60a900', '#01949b', ' #f17677'],
              label: {
                normal: {
                  formatter: '{b}\n{d}%'
                },

              },
              data: newData.seriesData
            }
          ]
        };
      },
      immediate: true,
      deep: true
    }
  }
};
</script>

<style lang="scss" scoped></style>