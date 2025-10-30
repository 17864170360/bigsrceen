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
    this.getPartition9Data()
  },
  methods: {
    getPartition9Data() {
      getPartition9Data()
        .then(response => {
          this.cdata = response.data;
        }).catch(error => {
        }).finally(() => {
        });
    },
  }
}
</script>

<style lang="scss" scoped>
</style>