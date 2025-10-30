<template>
  <div id="center">
    <div class="top_title">
      <dv-decoration-11 style="width:260px;height:60px;color: aqua;font-size: 40px;">馆藏量</dv-decoration-11>
    </div>
    <div class="up">
      <div class="center_icon">
        <img src="@/assets/image/dangan.svg" alt="SVG Image">
        <div>
          {{ tableData2[0].value}}
        </div>
        <div>
          {{ tableData2[0].name}}
        </div>
      </div>
      <div class="center_icon">
        <img src="@/assets/image/huanzhuangchaxun.svg" alt="SVG Image">
        <div>
         {{ tableData2[1].value}}
        </div>
        <div>
          {{ tableData2[1].name}}
        </div>
      </div>
      <div class="center_icon">
        <img src="@/assets/image/danganshixin.svg" alt="SVG Image">
        <div>
         {{ tableData2[2].value}}
        </div>
        <div>
          {{ tableData2[2].name}}
        </div>
      </div>
      <div class="center_icon">
        <img src="@/assets/image/数字化运营.svg" alt="SVG Image">
        <div>
        {{ tableData2[3].value}}%
        </div>
        <div>
         {{ tableData2[3].name}}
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
      tableData2: []
    }
  },
  components: {
  },
  mounted() {
    this.getPartition2Data()
  },
  methods: {
    getPartition2Data() {
      this.loading2 = true;
      getPartition2Data() // 移除分页参数
        .then(response => {
          this.tableData2 = response.data.map(row => ({
            ...row,
          })
          );
        }).catch(error => {
          this.tableData2 = [];
        }).finally(() => {
          this.loading2 = false;
        });
    },
  }
}
</script>

<style lang="scss" scoped>
#center {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  .up {
    width: 80%;
    display: flex;
    flex-wrap: wrap;
    margin-top: 50px;
    justify-content: space-around;

    .center_icon {
      width: 150px;
      // height: 300px;  
      font-size: 30px;
      display: flex;
      flex-direction: column;
      // justify-content: center;
      text-align: center;

      img {
        height: 120px;
      }

      div {
        padding: 10px;
      }
    }

    .item {
      border-radius: 6px;
      padding-top: 8px;
      margin-top: 8px;
      width: 32%;
      height: 70px;

      .dv-dig-flop {
        width: 150px;
        height: 30px;
      }
    }
  }

  .top_title {
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .down {
    padding: 6px 4px;
    padding-bottom: 0;
    width: 100%;
    display: flex;
    height: 255px;
    justify-content: space-between;

    .bg-color-black {
      border-radius: 5px;
    }

    .ranking {
      padding: 10px;
      width: 59%;

      .dv-scr-rank-board {
        height: 225px;
      }
    }

    .percent {
      width: 40%;
      display: flex;
      flex-wrap: wrap;

      .item {
        width: 50%;
        height: 120px;

        span {
          margin-top: 8px;
          font-size: 14px;
          display: flex;
          justify-content: center;
        }
      }

      .water {
        width: 100%;

        .dv-wa-le-po {
          height: 120px;
        }
      }
    }
  }
}
</style>
