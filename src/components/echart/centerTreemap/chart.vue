<template>
  <div ref="chartRef" class="chart-container"></div>
</template>

<script>
import * as echarts from 'echarts';

export default {
  name: 'CenterTreemapChart',
  props: {
    cdata: {
      type: Object,
      default: () => ({})
    }
  },
  data() {
    return {
      chart: null,
      currentType: 'treemap' // 默认显示矩形树状图
    };
  },
  mounted() {
    this.initChart();
    window.addEventListener('resize', this.handleResize);
  },
  beforeDestroy() {
    if (this.chart) {
      this.chart.dispose();
    }
    window.removeEventListener('resize', this.handleResize);
  },
  watch: {
    cdata: {
      handler(newData) {
        this.updateChart(newData);
      },
      deep: true
    }
  },
  methods: {
    initChart() {
      this.chart = echarts.init(this.$refs.chartRef, null, {
        renderer: 'svg' // 使用SVG渲染
      });
      
      // 初始化配置
      const option = {
        title: {
          text: '档案种类占比分析',
          left: 'center',
          textStyle: {
            color: '#fff',
            fontSize: 18
          }
        },
        tooltip: {
          trigger: 'item',
          formatter: '{b}: {c} ({d}%)'
        },
        toolbox: {
          feature: {
            saveAsImage: {
              pixelRatio: 2,
              backgroundColor: '#000'
            },
            myTool1: {
              show: true,
              title: '切换为旭日图',
              icon: 'path://M10 20H4v-2h6v-6h2v8zm4-12h-6v2h6v6h2V8zm-4 4H4v-2h6v-6h2v8z',
              onclick: () => this.switchChartType('sunburst')
            },
            myTool2: {
              show: true,
              title: '切换为矩形树状图',
              icon: 'path://M0 0h24v24H0z',
              onclick: () => this.switchChartType('treemap')
            }
          },
          right: 10,
          top: 10
        },
        series: []
      };
      
      this.chart.setOption(option);
    },
    
    updateChart(data) {
      if (!data || !data.categories || !data.categories.length) {
        return;
      }
      
      // 转换数据格式
      const treemapData = this.convertToTreemapData(data.categories);
      const sunburstData = this.convertToSunburstData(data.categories);
      
      let seriesOption;
      
      if (this.currentType === 'treemap') {
        seriesOption = [{
          name: '档案种类占比',
          type: 'treemap',
          data: treemapData,
          roam: false,
          label: {
            show: true,
            formatter: '{b}',
            fontSize: 10,
            color: '#fff'
          },
          itemStyle: {
            borderColor: '#000',
            borderWidth: 1
          },
          levels: [
            { // 第一层
              itemStyle: {
                borderWidth: 2,
                borderColor: '#333'
              }
            },
            { // 第二层
              colorSaturation: [0.3, 0.6]
            },
            { // 第三层
              colorSaturation: [0.5, 0.8]
            }
          ]
        }];
      } else { // sunburst
        seriesOption = [{
          name: '档案种类占比',
          type: 'sunburst',
          data: sunburstData,
          radius: ['10%', '90%'],
          label: {
            rotate: 'radial',
            color: '#fff',
            fontSize: 10
          },
          itemStyle: {
            borderColor: '#000',
            borderWidth: 1
          },
          levels: [
            {},
            { // 第二层
              r0: '15%',
              r: '35%',
              label: {
                fontSize: 12
              }
            },
            { // 第三层
              r0: '40%',
              r: '70%',
              label: {
                fontSize: 10
              }
            },
            { // 第四层
              r0: '75%',
              r: '95%',
              label: {
                fontSize: 8
              }
            }
          ]
        }];
      }
      
      this.chart.setOption({
        series: seriesOption
      });
    },
    
    convertToTreemapData(categories) {
      // 转换为矩形树状图需要的数据格式
      return categories.map(category => {
        const item = {
          name: category.name,
          value: category.value
        };
        
        if (category.children && category.children.length) {
          item.children = category.children.map(child => ({
            name: child.name,
            value: child.value
          }));
        }
        
        return item;
      });
    },
    
    convertToSunburstData(categories) {
      // 转换为旭日图需要的数据格式
      return categories.map(category => {
        const item = {
          name: category.name,
          value: category.value
        };
        
        if (category.children && category.children.length) {
          item.children = category.children.map(child => ({
            name: child.name,
            value: child.value
          }));
        }
        
        return item;
      });
    },
    
    switchChartType(type) {
      this.currentType = type;
      this.updateChart(this.cdata);
      
      // 切换图标和标题
      const option = this.chart.getOption();
      if (option.toolbox && option.toolbox.feature) {
        const toolboxFeature = option.toolbox.feature;
        
        // 确保myTool1和myTool2存在
        if (toolboxFeature.myTool1 && toolboxFeature.myTool2) {
          if (type === 'sunburst') {
            toolboxFeature.myTool1.title = '切换为矩形树状图';
            toolboxFeature.myTool2.title = '切换为旭日图';
          } else {
            toolboxFeature.myTool1.title = '切换为旭日图';
            toolboxFeature.myTool2.title = '切换为矩形树状图';
          }
          this.chart.setOption({ toolbox: option.toolbox });
        }
      }
    },
    
    handleResize() {
      if (this.chart) {
        this.chart.resize();
      }
    }
  }
};
</script>

<style scoped>
.chart-container {
  width: 100%;
  height: 100%;
}
</style>