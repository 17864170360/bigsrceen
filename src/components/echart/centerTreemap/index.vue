<template>
  <div class="center-treemap-container">
    <centerTreemapChart :cdata="chartData" />
  </div>
</template>

<script>
import centerTreemapChart from './chart.vue';
import { getPartition8Data } from '@/api/home.js';

export default {
  name: 'CenterTreemap',
  components: {
    centerTreemapChart
  },
  data() {
    return {
      chartData: {
        categories: []
      }
    };
  },
  mounted() {
    this.getChartData();
  },
  methods: {
    getChartData() {
      getPartition8Data()
        .then(response => {
          // 转换数据格式为矩形树状图和旭日图所需的结构
          this.chartData.categories = this.transformData(response.data);
        })
        .catch(error => {
          console.error('获取图表数据失败:', error);
          // 如果获取失败，使用模拟数据
          this.chartData.categories = this.generateMockData();
        });
    },
    
    transformData(data) {
      // 转换从API获取的数据为图表所需的格式
      if (!data || !data.xData || !data.xData.length) {
        return [];
      }
      
      // 这里假设数据结构是：
      // xData: ['文书档案', '科技档案', '会计档案', ...]
      // zhiData: [1234, 5678, 9012, ...] - 纸质档案数量
      // numData: [2345, 6789, 0123, ...] - 电子档案数量
      // numCopyData: [3456, 7890, 1234, ...] - 副本数量
      
      const categories = [];
      
      // 创建主要类别
      data.xData.forEach((name, index) => {
        const category = {
          name: name,
          value: data.zhiData[index] + data.numData[index] + data.numCopyData[index],
          children: [
            {
              name: '纸质档案',
              value: data.zhiData[index]
            },
            {
              name: '电子档案',
              value: data.numData[index]
            },
            {
              name: '副本档案',
              value: data.numCopyData[index]
            }
          ]
        };
        
        categories.push(category);
      });
      
      return categories;
    },
    
    generateMockData() {
      // 生成不少于30种档案类型的模拟数据
      const mainCategories = [
        '文书档案', '科技档案', '会计档案', '人事档案', '声像档案',
        '电子档案', '实物档案', '工程档案', '合同档案', '专利档案',
        '商标档案', '版权档案', '财务档案', '审计档案', '项目档案',
        '行政档案', '业务档案', '客户档案', '供应商档案', '员工档案',
        '学生档案', '医疗档案', '科研档案', '教学档案', '实验档案',
        '产品档案', '设备档案', '基建档案', '档案目录', '档案索引'
      ];
      
      return mainCategories.map(category => {
        // 为每个主要类别生成随机数据
        const total = Math.floor(Math.random() * 10000) + 1000;
        const paper = Math.floor(total * 0.6);
        const electronic = Math.floor(total * 0.3);
        const copy = total - paper - electronic;
        
        return {
          name: category,
          value: total,
          children: [
            {
              name: '纸质档案',
              value: paper
            },
            {
              name: '电子档案',
              value: electronic
            },
            {
              name: '副本档案',
              value: copy
            }
          ]
        };
      });
    }
  }
};
</script>

<style scoped>
.center-treemap-container {
  width: 100%;
  height: 100%;
}
</style>