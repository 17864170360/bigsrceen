<template>
  <div id="centerRight1">
    <div class="bg-color-black">
      <div class="d-flex pt-2 pl-2">
        <span>
          <icon name="align-left" class="text-icon"></icon>
        </span>
        <span class="text mx-2">利用总次数</span>
      </div>
      <div class="center_right_icon">
        <div class="icon_item">
          <div>
            <img src="@/assets/image/touxiang.svg" alt="SVG Image">
          </div>
           <div class="ml-2">
            <div> {{ tableData3[0].value}}</div>
            <div>{{ tableData3[0].name}}</div>
           </div>
        </div>
        <div class="icon_item">
          <div>
            <img src="@/assets/image/copy.svg" alt="SVG Image">
          </div>
            <div class="ml-2">
            <div> {{ tableData3[1].value}}</div>
            <div>{{ tableData3[1].name}}</div>
           </div>
        </div>
        <div class="icon_item">
          <div>
            <img src="@/assets/image/sdangan.svg" alt="SVG Image">
          </div>
           <div class="ml-2">
            <div>{{ tableData3[2].value}}</div>
            <div> {{ tableData3[2].name}}</div>
           </div>
        </div>
        <div class="icon_item">
          <div>
            <img src="@/assets/image/pcopy.svg" alt="SVG Image">
          </div>
           <div class="ml-2">
            <div>{{ tableData3[3].value}}</div>
            <div>{{ tableData3[3].name}}</div>
           </div>
        </div>

        <div class="icon_item">
          <div>
            <img src="@/assets/image/tdangan.svg" alt="SVG Image">
          </div>
           <div class="ml-2">
            <div>{{ tableData3[3].value}}</div>
            <div>{{ tableData3[4].name}}</div>
           </div>
        </div>
      </div>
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
      tableData3: []
    }
  },
  components: {
  },
  mounted() {
    this.getPartition3Data()
  },
  methods: {
    getPartition3Data() {
      this.loading2 = true;
      getPartition3Data() // 移除分页参数
        .then(response => {
          this.tableData3 = response.data.seriesData
        }).catch(error => {
          this.tableData3 = [];
        }).finally(() => {
          this.loading2 = false;
        });
    },
  }
}
</script>

<style lang="scss" scoped>
#centerRight1 {
  $box-height: 100%;
  $box-width: 100%;
  padding: 5px;
  // height: $box-height;
  width: $box-width;
  border-radius: 5px;
  .bg-color-black {
    padding: 5px;
    // height: $box-height;
    width: $box-width;
    border-radius: 10px;
  }
  .center_right_icon{
    width: 100%;
    display: flex;
    justify-content: start;
    flex-wrap: wrap;
    .icon_item{
      width: 220px;
      height: 90px;
      display:flex ;
      justify-content: center;
      align-items: center;
      img{
        width: 60px;
        height: 60px;
      }
    }
  }
  .text {
    font-size: 16px;
    color: aqua;
  }
  .body-box {
    border-radius: 10px;
    overflow: hidden;
    .dv-cap-chart {
      width: 100%;
      height: 160px;
    }
  }
}
</style>
