<template>
  <div>
    <Chart :cdata="cdata" />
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
import Chart from './chart.vue';
export default {
  data() {
    return {
      cdata: {
        xData: [],
        zhiData: [],
        numData: [],
        numCopyData: [],
      }
    }

  },
  components: {
    Chart,
  },
  mounted() {
    this.getPartition8Data()
  },
  methods: {
    getPartition8Data() {
      getPartition8Data()
        .then(response => {
          this.cdata = {
            xData: response.data.xData || [],
            zhiData: response.data.zhiData || [],
            numData: response.data.numData || [],
            numCopyData: response.data.numCopyData || []
          };
        }).catch(error => {
          console.error('Failed to fetch data:', error);
          this.cdata = {
            xData: [],
            zhiData: [],
            numData: [],
            numCopyData: []
          };
        }).finally(() => {
        });
    },
  }
}
</script>

<style lang="scss" scoped></style>