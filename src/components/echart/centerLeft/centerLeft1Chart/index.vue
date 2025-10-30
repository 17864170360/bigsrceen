<template>
  <div v-if="cdata">
    <Chart :cdata="cdata" />
  </div>
</template>

<script>
/* eslint-disable */
import Chart from './chart.vue';
import {
  getPartition1Data
} from "@/api/home.js";
export default {
  data() {
    return {
      cdata: {},
    }
  },
  components: {
    Chart,
  },
  mounted() {
    this.getPartition1Data() 
  },
  methods: {
    getPartition1Data() {
      getPartition1Data() // 移除分页参数
        .then(response => {
          this.cdata = response.data;
        }).catch(error => {
        }).finally(() => {
        });
    },
  }
}
</script>

<style lang="scss" scoped></style>