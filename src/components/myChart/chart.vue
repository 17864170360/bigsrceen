<template>
    <div>
        <Echart :options="options" id="centreRight2Chart1" height="220px" width="100%"></Echart>
    </div>
</template>

<script>
import Echart from '@/common/echart'

export default {
    data() {
        return {
            options: {},
        };
    },
    components: {
        Echart,
    },
    props: {
        cdata: {
            type: Object,
            default: () => ({})
        },
    },
    watch: {
        cdata: {
            handler(newData) {
                this.options = {
                    backgroundColor: "#10162a",
                    legend: {
                data: ["人次", "件次"],
                orient: 'horizontal',
                x:'50%',      //可设定图例在左、右、居中
                y:'left',  //可设定图例在上、下、居中
                align:'left',
                top:'10',
                icon:"rect",  //设置显示为矩形
                textStyle: { //图例文字的样式
                    color:"#ffffff",
                    fontSize: 14,
                     padding: [1, 10],
                    fontWeight: 'normal',
                    fontStretch: 'normal',
                    letterSpacing: 0,
                    fontFamily:'SourceHanSansCN-Regular',

                    },
                itemWidth: 11,
                itemHeight:11,
                itemGap: 40 , //图例之间的距离
                padding:[0,0,0,0]
            },  
                    tooltip: {
                        trigger: 'axis',
                        axisPointer: {
                            type: 'shadow'
                        },
                        backgroundColor: 'rgba(9, 24, 48, 0.5)',
                        borderColor: 'rgba(75, 253, 238, 0.4)',
                        textStyle: {
                            color: '#CFE3FC',
                        },
                        borderWidth: 1,
                    },
                    grid: {
                        top: '15%',
                        right: '5%',
                        left: "5%",
                        bottom: '12%'
                    },
                    xAxis: [{
                        name: "月份",
                        type: 'category',
                        data: newData.xData,
                        axisLine: {
                            lineStyle: {
                                color: '#FFFFFF'
                            }
                        },
                        axisLabel: {
                            margin: 10,
                            color: '#e2e9ff',
                            textStyle: {
                                fontSize: 12
                            },
                        },
                        axisTick: {
                            show: false
                        }
                    }],
                    yAxis: [{
                        name: "次",
                        axisLabel: {
                            formatter: '{value}',
                            color: '#e2e9ff',
                        },
                        axisTick: {
                            show: false
                        },
                        axisLine: {
                            show: true,
                            lineStyle: {
                                color: '#FFFFFF'
                            }
                        },
                        splitLine: {
                            lineStyle: {
                                color: 'rgba(255,255,255,0.12)'
                            }
                        }
                    }],
                    series: [
                        {
                            type: 'bar',
                            name: '人次',
                            data: newData.seriesData1,
                            barWidth: '30%',
                            itemStyle: {
                                normal: {
                                    // color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
                                    //     offset: 0,
                                    //     color: 'rgba(0,237,255,1)'
                                    // },
                                    // {
                                    //     offset: 1,
                                    //     color: 'rgba(0,237,255,0.4)'
                                    // },
                                    // ], false),
                                    shadowColor: 'rgba(0,160,221,1)',
                                    shadowBlur: 4,
                                }
                            },
                            label: {
                                normal: {
                                    show: false,
                                    lineHeight: 10,
                                    formatter: '{c}',
                                    position: 'top',
                                    textStyle: {
                                        color: '#00D6F9',
                                        fontSize: 12
                                    }

                                }
                            }
                        },

                        {
                            type: 'bar',
                            name: '件次',
                            data: newData.seriesData2,
                            barWidth: '30%',
                            itemStyle: {
                                normal: {
                                    // color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
                                    //     offset: 0,
                                    //     color: 'rgba(0,244,255,1)' // 0% 处的颜色
                                    // }, {
                                    //     offset: 1,
                                    //     color: 'rgba(0,77,167,1)' // 100% 处的颜色
                                    // }], false),
                                    shadowColor: 'rgba(0,160,221,1)',
                                    shadowBlur: 4,
                                }
                            },
                            label: {
                                normal: {
                                    show: false,
                                    lineHeight: 10,
                                    formatter: '{c}',
                                    position: 'top',
                                    textStyle: {
                                        color: '#00D6F9',
                                        fontSize: 12
                                    }

                                }
                            }
                        },]
                };
            },
            immediate: true,
            deep: true
        }
    }
};
</script>