<template>
    <div id="bottom_center">
        <div class="bg-color-black">
            <div class="pt-2 pl-2 bottom_style" >
                <div class="bottom_title">
                    <div class="text mx-2">档案接收统计</div>
                </div>
            </div>
            <div class="d-flex jc-center">
                <bottomCenterLineChart class="chart_style" />
            </div>
        </div>
    </div>
</template>

<script>
import bottomCenterLineChart from '@/components/bottomChart/centerChart'
export default {
    data() {
        return {
        }
    },
    components: {
        bottomCenterLineChart
    },
    mounted() {
    },
    methods: {

    }
}
</script>

<style lang="scss" scoped>
$box-width: 100%;
$box-height: 100%;

#bottom_center {
    padding: 16px;
    height: $box-height;
    width: $box-width;
    border-radius: 10px;

    .title-flex {
        display: flex;
        justify-content: space-between;
        width: 90%;

        div {
            // width: 20%;
        }
    }
    .bottom_style{
        display: flex;
        justify-content: center;
        height: 50px;
        line-height: 50px;
        text-align: center;
    }
    .bg-color-black {
        width: 100%;
        height: 100%;
        text-align: center;
        border-radius: 10px;
    }

    .bottom_title {
        width: 100%;
        width: 260px;
        height: 60px;
        color: aqua;
        font-size: 40px;
        text-align: center;
    }

    .chart_style {
        width: 100%;
        height: 100%;
    }

    .dv-dec-3 {
        position: relative;
        width: 100px;
        height: 20px;
        top: -3px;
    }

    .bottom-data {
        .item-box {
            &>div {
                padding-right: 5px;
            }

            font-size: 14px;
            float: right;
            position: relative;
            width: 50%;
            color: #d3d6dd;

            .dv-digital-flop {
                width: 120px;
                height: 30px;
            }

            // 金币
            .coin {
                position: relative;
                top: 6px;
                font-size: 20px;
                color: #ffc107;
            }

            .colorYellow {
                color: yellowgreen;
            }

            p {
                text-align: center;
            }
        }
    }
}
</style>
