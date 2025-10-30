<template>
  <div class="centerLeft2 ">
      <div class="ranking bg-color-black">
        <div class="d-flex">
          <span class="text mx-2">总存储{{ dataNum }}T</span>
        </div>
        <dv-scroll-ranking-board class="dv-scr-rank-board mt-1" :config="ranking"  :key="ranking.data.length"/>
      </div>
  </div>
</template>

<script>
/* eslint-disable */
import {
  getPartition1Data, getPartition2Data, getPartition3Data,
  getPartition4Data, getPartition5Data, getPartition6Data,
  getPartition7Data, getPartition8Data, getPartition9Data,
  getPartition10Data
} from "@/api/home.js";
export default {
 data() {
  return {
    dataNum: "",
    ranking: {
      data: [],
      carousel: 'single',
      unit: '', // 取消默认单位，自定义格式
      // 自定义显示文本：原始数量 + 百分比
      valueFormatter: ({ originCount, percentText }) => {
        return `${originCount} 件 (${percentText})`;
      }
    },
  }
},
  mounted() {
    this.getPartition4Data()
  },
  methods: {
  getPartition4Data() {
  getPartition4Data()
    .then(response => {
      const resData = response.data;
      console.log('获取数据成功',resData);
      
      this.dataNum = resData.total; // 总存储量（注意单位一致性）
      const seriesData = resData.seriesData; // 原始数据：[{name: 'xxx', value: 400}, ...]
      const totalCount = resData.total; // 总数量（后端返回的总和）

      this.ranking.data = seriesData.map(item => {
        // 计算百分比数值（如 400/2500*100 = 16）
        const percentValue = totalCount > 0 
          ? (item.value / totalCount * 100) 
          : 0;
          console.log('百分比数值',percentValue,item.name,item.value);
          
        return {
          name: item.name, // 档案名称
          value: percentValue, // 柱状图长度由该百分比数值驱动
          originCount: item.value, // 原始数量（用于文本展示）
          percentText: percentValue.toFixed(2) + '%' // 百分比文本（用于展示）
        };
      });

      // 强制更新组件（确保数据变更后重新渲染）
      this.ranking = { ...this.ranking };

    }).catch(error => {
      console.error("数据获取失败：", error);
    });
}
  }
}
</script>

<style lang="scss" scoped>
$box-height: 100%;
$box-width: 100%;

.centerLeft2 {
  padding: 16px;
  // padding-top: 20px;
  height: $box-height;
  width: $box-width;
  border-radius: 5px;

  .bg-color-black {
    height: 95%;
    border-radius: 10px;
  }

  .text {
    font-size: 16px;
    color: aqua;
  }



  .ranking {
    padding: 10px;
    width: 98%;
    height: 95%;

    .dv-scr-rank-board {
      height: 80%;
    }
  }
}
</style>
