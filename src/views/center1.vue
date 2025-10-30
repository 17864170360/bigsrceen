<template>
    <div id="center1">
        <div class="top_title">
            <dv-decoration-11 style="width:260px;height:60px;color: aqua;font-size: 40px;">数字化</dv-decoration-11>
        </div>
        <!--         <el-table :data="tableData" style="width: 90%; ">
            <el-table-column prop="name" label="档案类型" width="180">
            </el-table-column>
            <el-table-column prop="value" label="总案卷数" width="180">
            </el-table-column>
            <el-table-column prop="itemCount" label="件数">
            </el-table-column>
            <el-table-column prop="digitizedCount" label="已数字化件数">
            </el-table-column>
            <el-table-column prop="digitizationRate" label="数字化率">
            </el-table-column>
        </el-table> -->
        <dv-scroll-board :config="config" style="width:800px;height:250px" />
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
// import { config } from "vue/types/umd";

export default {
    data() {
        return {
            config: {
                header: [],
                data: [
                ],
                headerBGC:"#003B51"
            },

            tableData: []
        }
    },
    mounted() {
        this.getPartition5Data()
    },
    methods: {
        getPartition5Data() {
            getPartition5Data()
                .then(response => {
                    // this.tableData = response.data
                    this.config = {
                        header: ['档案类型', '总案卷数', '件数',"已数字化件数","数字化率"],
                        data:response.data.tableData
                    }
                }).catch(error => {
                }).finally(() => {
                });
        },
    }

}
</script>

<style lang="scss" scoped>
#center1 {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    height: 85%;

    .top_title {
        width: 100%;
        display: flex;
        justify-content: center;
        align-items: center;
    }

    ::v-deep(.el-table th) {
        background-color: #166fc6;
        color: #fff;
        font-weight: 500;
    }

    ::v-deep .el-table tr {
        background-color: #0e1427;
        color: #fff;
    }

    ::v-deep .el-table td,
    .building-top .el-table th.is-leaf {
        border-bottom: 1px solid #007ACC;
    }

    ::v-deep .el-table__body tr:hover>td {
        background-color: #007ACC !important;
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
<style>
.common-table-container .el-table,
.common-table-container .el-table__expanded-cell {
    background-color: transparent !important;
    background-color: #313856;
    color: #fff;
}
</style>
