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
  data () {
    return {
      cdata: {
        xData: [], seriesData1:[], seriesData2: [] }
    }
  },
  components: {
    Chart,
  },
    mounted() {
        this.getPartition6Data()
    },
    methods: {
        getPartition6Data() {
            getPartition6Data()
                .then(response => {
                  this.cdata.xData = response.data.xData
                  this.cdata.seriesData1 = response.data.seriesData1
                   this.cdata.seriesData2 = response.data.seriesData2            
                }).catch(error => {
                }).finally(() => {
                });
        },
    }
}
</script>

<style lang="scss" scoped>
</style>