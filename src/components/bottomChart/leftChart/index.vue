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
        seriesData: [
        ]
      }
    }
  },
  components: {
    Chart,
  },
  mounted() {
    this.getPartition7Data()
  },
  methods: {
    getPartition7Data() {
      getPartition7Data()
        .then(response => {
          this.cdata = {
            xData: response.data.xData || [],
            seriesData: response.data.seriesData || []
          };
        }).catch(error => {
          console.error('Failed to fetch data:', error);
          this.cdata = {
            xData: [],
            seriesData: []
          };
        }).finally(() => {
        });
    },
  }

}
</script>

<style lang="scss" scoped></style>