<template>
  <div>
    <Echart :options="options" id="bottomRightPieChart" height="240px" width="100%"></Echart>
  </div>
</template>

<script>
import Echart from '@/common/echart'
import echarts from 'echarts';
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
        let color = ['#fb734e', '#e32f46', '#94d96c', '#0bbcb7', '#1a9bfc', '#7049f0'];
        let dataStyle = {
          normal: {
            label: {
              show: false
            },
            labelLine: {
              show: false
            },
            shadowBlur: 40,
            borderWidth: 10,
            shadowColor: 'rgba(0, 0, 0, 0)' //边框阴影
          }
        };
        let placeHolderStyle = {
          normal: {
            color: '#393d50',
            label: {
              show: false
            },
            labelLine: {
              show: false
            }
          },
          emphasis: {
            color: '#393d50'
          }
        };
        this.options = {
          backgroundColor: '#10162a',
          title: {
            x: 'center',
            y: 'center',
            textStyle: {
              fontWeight: 'normal',
              fontSize: 24,
              color: "#fff",
            }
          },
          tooltip: {
            trigger: 'item',
            show: true,
            formatter: "{b} : <br/>{d}%",
            backgroundColor: 'rgba(0,0,0,0.7)', // 背景
            padding: [8, 10], //内边距
            extraCssText: 'box-shadow: 0 0 3px rgba(255, 255, 255, 0.4);', //添加阴影
          },
          legend: {
            orient: 'vertical',
            // icon: 'circle',
            left: 'left',
            top: '20',
            itemGap: 20,
            data: newData.xData,
            textStyle: {
              color: '#fff'
            }
          },
          series: [{
            name: 'Line 1',
            type: 'pie',
            clockWise: false,
            radius: [43, 50],
            center: ['50%', '50%'],
            itemStyle: dataStyle,
            hoverAnimation: false,
            startAngle: 90,
            label: {
              borderRadius: '10',
            },
            data: [{
              value: newData.seriesData[0].value,
              name: newData.seriesData[0].name,
              itemStyle: {
                normal: {
                  color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
                    offset: 0,
                    color: color[0]
                  }, {
                    offset: 1,
                    color: color[1]
                  }])
                }
              }
            },
            {
              value: 1000 - newData.seriesData[0].value,
              name: '',
              tooltip: {
                show: false
              },
              itemStyle: placeHolderStyle
            },
            ]
          },
          {
            name: 'Line 2',
            type: 'pie',
            clockWise: false,
            radius: [60, 65],
            center: ['50%', '50%'],
            itemStyle: dataStyle,
            hoverAnimation: false,
            startAngle: 90,
            data: [{
              value: newData.seriesData[1].value,
              name: newData.seriesData[1].name,
              itemStyle: {
                normal: {
                  color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
                    offset: 0,
                    color: color[2]
                  }, {
                    offset: 1,
                    color: color[3]
                  }])
                }
              }
            },
            {
              value: 1000 - newData.seriesData[1].value,
              name: '',
              tooltip: {
                show: false
              },
              itemStyle: placeHolderStyle
            },
            ]
          },
          {
            name: 'Line 3',
            type: 'pie',
            clockWise: false,
            radius: [85, 90],
            center: ['50%', '50%'],
            itemStyle: dataStyle,
            hoverAnimation: false,
            startAngle: 90,
            data: [{
              value: newData.seriesData[2].value,
              name: newData.seriesData[2].name,
              itemStyle: {
                normal: {
                  color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
                    offset: 0,
                    color: color[4]
                  }, {
                    offset: 1,
                    color: color[5]
                  }]),
                }
              }
            },
            {
              value: 1000 - newData.seriesData[2].value,
              name: '',
              tooltip: {
                show: false
              },
              itemStyle: placeHolderStyle
            },
            ]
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