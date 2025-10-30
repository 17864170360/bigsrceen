<template>
  <div>
    <Echart 
      :options="options" 
      id="bottomLeftPieChart" 
      height="200px" 
      width="100%"
      ref="chartRef"
    ></Echart>
    <!-- 可选：添加播放/暂停控制按钮 -->
    <div class="control-buttons">
      <button @click="togglePlay">{{ isPlaying ? '暂停' : '播放' }}</button>
    </div>
  </div>
</template>

<script>
import Echart from '@/common/echart'
import echarts from 'echarts';

export default {
  data() {
    return {
      options: {},
      chart: null,          // 图表实例
      timer: null,          // 定时器
      currentStart: 0,      // 当前起始位置
      playStep: 5,          // 每次滚动的百分比
      playInterval: 1000,   // 滚动间隔时间(ms)
      isPlaying: true       // 是否正在播放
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
            show: true,
            trigger: 'axis'
          },
          legend: {
            show: true,
            x: 'center',
            y: '35',
            icon: 'stack',
            itemWidth: 10,
            itemHeight: 10,
            textStyle: {
              color: '#1bb4f6'
            },
            data: ['纸质档案', '数字化副本（卷）', '数字化副本（件）']
          },
          // 添加dataZoom组件实现滚动条
          dataZoom: [
            {
              type: 'slider',
              show: true,
              xAxisIndex: 0,
              start: 0,
              end: 60,
              height: 10,
              bottom: 5,
              backgroundColor: 'transparent',
              fillerColor: 'rgba(150, 150, 150, 0.3)',
              borderColor: 'rgba(100, 100, 100, 0.5)',
              handleStyle: {
                color: '#1bb4f6'
              }
            },
            {
              type: 'inside',
              xAxisIndex: 0,
              start: 0,
              end: 60
            }
          ],
          grid: {
            top: '40%',
            left: '5%',
            right: '5%',
            bottom: '20%',
          },
          xAxis: [{
            type: 'category',
            axisLine: {
              show: true
            },
            splitArea: {
              show: true,
              color: '#f00',
              lineStyle: {
                color: '#f00'
              },
            },
            axisLabel: {
              color: '#fff'
            },
            splitLine: {
              show: false
            },
            boundaryGap: false,
            data: newData.xData,
          }],
          yAxis: [{
            type: 'value',
            name: '数量（卷/件）',
            axisTick: {
                show: false
            },
            axisLine: {
                lineStyle: {
                    color: '#57617B'
                }
            },
            axisLabel: {
                margin: 10,
                textStyle: {
                    fontSize: 14
                }
            },
            splitLine: {
                lineStyle: {
                    color: '#57617B'
                }
            }
          }],
          series: [
            {
              name: '纸质档案',
              type: 'line',
              smooth: true,
              showAllSymbol: true,
              symbol: 'circle',
              symbolSize: 15,
              lineStyle: {
                normal: {
                  color: "#00b3f4",
                  shadowColor: 'rgba(0, 0, 0, .3)',
                  shadowBlur: 0,
                  shadowOffsetY: 5,
                  shadowOffsetX: 5,
                },
              },
              itemStyle: {
                color: "#00b3f4",
                borderColor: "#fff",
                borderWidth: 3,
                shadowColor: 'rgba(0, 0, 0, .3)',
                shadowBlur: 0,
                shadowOffsetY: 2,
                shadowOffsetX: 2,
              },
              tooltip: {
                show: true
              },
              areaStyle: {
                normal: {
                  color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
                    offset: 0,
                    color: 'rgba(0,179,244,0.3)'
                  },
                  {
                    offset: 1,
                    color: 'rgba(0,179,244,0)'
                  }
                  ], false),
                  shadowColor: 'rgba(0,179,244, 0.9)',
                  shadowBlur: 20
                }
              },
              data: newData.zhiData
            },
            {
              name: '数字化副本（卷）',
              type: 'line',
              smooth: true,
              showAllSymbol: true,
              symbol: 'circle',
              symbolSize: 15,
              lineStyle: {
                normal: {
                  color: "#00ca95",
                  shadowColor: 'rgba(0, 0, 0, .3)',
                  shadowBlur: 0,
                  shadowOffsetY: 5,
                  shadowOffsetX: 5,
                },
              },
              itemStyle: {
                color: "#00ca95",
                borderColor: "#fff",
                borderWidth: 3,
                shadowColor: 'rgba(0, 0, 0, .3)',
                shadowBlur: 0,
                shadowOffsetY: 2,
                shadowOffsetX: 2,
              },
              tooltip: {
                show: true
              },
              areaStyle: {
                normal: {
                  color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
                    offset: 0,
                    color: 'rgba(0,202,149,0.3)'
                  },
                  {
                    offset: 1,
                    color: 'rgba(0,202,149,0)'
                  }
                  ], false),
                  shadowColor: 'rgba(0,202,149, 0.9)',
                  shadowBlur: 20
                }
              },
              data: newData.numData,
            },
            {
              name: '数字化副本（件）',
              type: 'line',
              smooth: true,
              showAllSymbol: true,
              symbol: 'circle',
              symbolSize: 15,
              lineStyle: {
                normal: {
                  color: "#aecb56",
                  shadowColor: 'rgba(0, 0, 0, .3)',
                  shadowBlur: 0,
                  shadowOffsetY: 5,
                  shadowOffsetX: 5,
                },
              },
              itemStyle: {
                color: "#aecb56",
                borderColor: "#fff",
                borderWidth: 3,
                shadowColor: 'rgba(0, 0, 0, .3)',
                shadowBlur: 0,
                shadowOffsetY: 2,
                shadowOffsetX: 2,
              },
              tooltip: {
                show: true
              },
              areaStyle: {
                normal: {
                  color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
                    offset: 0,
                    color: 'rgba(114,144,89,0.9)'
                  }, {
                    offset: 1,
                    color: 'rgba(7,44,90,0.3)'
                  }
                  ], false),
                  shadowColor: 'rgba(0,202,149, 0.9)',
                  shadowBlur: 20
                }
              },
              data: newData.numCopyData,
            },
          ]
        };
        
        // 图表配置更新后重启自动播放
        this.$nextTick(() => {
          this.initChartInstance();
          if (this.isPlaying) {
            this.startPlay();
          }
        });
      },
      immediate: true,
      deep: true
    }
  },
  mounted() {
    // 初始化图表实例
    this.$nextTick(() => {
      this.initChartInstance();
      this.startPlay();
    });
  },
  beforeDestroy() {
    // 清除定时器
    this.stopPlay();
  },
  methods: {
    // 获取图表实例
    initChartInstance() {
      if (this.$refs.chartRef && this.$refs.chartRef.chart) {
        this.chart = this.$refs.chartRef.chart;
      }
    },
    
    // 开始自动播放
    startPlay() {
      // 先清除已有的定时器
      this.stopPlay();
      
      this.timer = setInterval(() => {
        if (!this.chart) return;
        
        // 计算下一个起始位置
        this.currentStart += this.playStep;
        
        // 当滚动到末尾时，重新回到开始位置
        if (this.currentStart > 100 - this.options.dataZoom[0].end) {
          this.currentStart = 0;
        }
        
        // 更新dataZoom范围
        this.chart.dispatchAction({
          type: 'dataZoom',
          start: this.currentStart,
          end: this.currentStart + this.options.dataZoom[0].end,
          xAxisIndex: 0
        });
      }, this.playInterval);
      
      this.isPlaying = true;
    },
    
    // 停止自动播放
    stopPlay() {
      if (this.timer) {
        clearInterval(this.timer);
        this.timer = null;
      }
      this.isPlaying = false;
    },
    
    // 切换播放/暂停状态
    togglePlay() {
      if (this.isPlaying) {
        this.stopPlay();
      } else {
        this.startPlay();
      }
    }
  }
};
</script>

<style lang="scss" scoped>
.control-buttons {
  margin-top: 10px;
  text-align: center;
  
  button {
    padding: 4px 12px;
    background-color: #1bb4f6;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    
    &:hover {
      background-color: #0e9cd6;
    }
  }
}
</style>
