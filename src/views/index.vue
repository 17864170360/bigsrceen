<template>
  <div>
    <div id="index" ref="appRef">
      <div class="bg">
        <dv-loading v-if="loading">Loading...</dv-loading>
        <div v-else class="host-body">
          <div class="d-flex jc-center">
            <dv-decoration-10 class="dv-dec-10" />
            <div class="d-flex jc-center">
              <dv-decoration-8 class="dv-dec-8" :color="decorationColor" />
              <div class="title">
                <span class="title-text" @click="showFlowEditor = true">{{ systemName }}</span>
                <dv-decoration-6 class="dv-dec-6" :reverse="true" :color="['#50e3c2', '#67a1e5']" />
              </div>
              <dv-decoration-8 class="dv-dec-8" :reverse="true" :color="decorationColor" />
            </div>
            <dv-decoration-10 class="dv-dec-10-s" />
          </div>

          <!-- 第二行 -->
          <div class="d-flex jc-between px-2">
            <div class="d-flex aside-width">
              <div class="react-left ml-4 react-l-s">
                <span class="react-left"></span>
              </div>
              <div class="react-left ml-3">
              </div>
            </div>
            <div class="d-flex aside-width">
              <div class="react-right bg-color-blue mr-3">
                <a :href="link" target="_blank" rel="noopener noreferrer" class="custom-link">external link</a>
              </div>
              <div class="react-right mr-4 react-l-s">
                <span class="react-after"></span>
                <span class="text">{{ dateYear }} {{ dateWeek }} {{ dateDay }}</span>
              </div>
            </div>
          </div>

          <div class="body-box">
            <!--top数据分区一、二、三 -->
            <div class="content-box">
              <div>
                <dv-border-box-12>
                  <centerLeft1 />
                </dv-border-box-12>
              </div>
              <div>
                <center />
              </div>
              <div>
                <dv-border-box-12>
                  <centerRight1 />
                </dv-border-box-12>
              </div>
            </div>
            <!-- center数据分区四、五、六 -->
            <div class="bottom-box23">
              <PhysicsSandbox />
            </div>
            <!-- bottom数据 分区七、八、九 -->
            <div class="bottom2-box">
              <div style="height: 100%;">
                <dv-border-box-12>
                  <bottomLeft />
                </dv-border-box-12>
              </div>
              <!-- 中间 -->
              <div>
                <dv-border-box-12>
                  <center2 />
                </dv-border-box-12>
              </div>
              <!-- 中间 -->
              <div>
                <dv-border-box-12>
                  <bottomRight />
                </dv-border-box-12>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>

    <el-dialog
      title="流程编辑器"
      :visible.sync="showFlowEditor"
      :width="'70%'"
      :height="'70%'"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      center
    >
      <FlowEditor />
    </el-dialog>
  </div>
</template>

<script>
/* eslint-disable */
import drawMixin from "../utils/drawMixin";
import { formatTime } from '../utils/index.js'
import centerLeft1 from './centerLeft1'
import centerLeft2 from './centerLeft2'
import centerRight1 from './centerRight1'
import centerRight2 from './centerRight2'
import center from './center'
import center1 from './center1'
import center2 from './center2'
import bottomLeft from './bottomLeft'
import bottomRight from './bottomRight'
import PhysicsSandbox from '../components/PhysicsSandbox'
import FlowEditor from '../components/FlowEditor'
import {
  getPartition10Data
} from "@/api/home.js";
export default {

  mixins: [drawMixin],
  data() {
    return {
      systemName: "",
      link: "",
      timing: null,
      loading: true,
      dateDay: null,
      dateYear: null,
      dateWeek: null,
      weekday: ['周日', '周一', '周二', '周三', '周四', '周五', '周六'],
      decorationColor: ['#568aea', '#000000'],
      showFlowEditor: false
    }
  },
  components: {
    centerLeft1,
    centerLeft2,
    centerRight1,
    centerRight2,
    center,
    center1,
    center2,
    bottomLeft,
    bottomRight,
    PhysicsSandbox,
    FlowEditor
  },
  mounted() {
    this.timeFn()
    this.cancelLoading()
    this.getPartition10Data();
  },
  beforeDestroy() {
    clearInterval(this.timing)
  },
  methods: {
    timeFn() {
      this.timing = setInterval(() => {
        this.dateDay = formatTime(new Date(), 'HH: mm: ss')
        this.dateYear = formatTime(new Date(), 'yyyy-MM-dd')
        this.dateWeek = this.weekday[new Date().getDay()]
      }, 1000)
    },
    cancelLoading() {
      setTimeout(() => {
        this.loading = false
      }, 500)
    },


    getPartition10Data() {
      getPartition10Data()
        .then(response => {
          this.link = response.data.link;
          this.systemName = response.data.systemName;

        }).catch(error => {
          console.log('getPartitionData error', error);
        }).finally(() => {
        });
    },
    closeFlowEditor() {
      this.showFlowEditor = false;
    }
  }
}
</script>

<style lang="scss" scoped>
@import '../assets/scss/index.scss';
::v-deep .custom-link {
   color: aqua;
  text-decoration: none;
  font-size: 25px;
  font-style: normal !important;
  &:hover {
    color: #4a3aa3;
    text-decoration: underline;
  }
}
// ::v-deep .dv-border-box-11-title[fill] {
// fill:#3ce3c6 !important; // 更换颜色
// }
</style>
