<template>
  <div :id="chartId" class="chart-container" style="width:80%; height:80%;"></div>
</template>


<script>
import * as echarts from 'echarts';

export default {
  name: 'EChartsBarChart',
  props: {
    chartId: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      default: '',
    },
    xAxisData: {
      type: Array,
      required: true,
    },
    seriesData: {
      type: Array,
      required: true,
    },
    backgroundColorImage: {
      type: String,
      default: ''
    }
  },
  mounted() {
    this.initChart();
  },
  methods: {
    initChart() {
      const chart = echarts.init(document.getElementById(this.chartId), 'white', { renderer: 'canvas' });

      let option = {
        backgroundColor: 'transparent', // 设置背景为透明
        animation: true,

        series: [
          {
            type: "bar",
            name: "产量",
            legendHoverLink: true,
            data: this.seriesData,

            itemStyle: {
              color: {
                type: "linear",
                x: 0,
                y: 0,
                x2: 0,
                y2: 1,
                colorStops: [
                  {
                    offset: 0,
                    color: "rgba(143,84,42,0.9)"
                  },
                  {
                    offset: 1,
                    color: "rgba(210, 180, 140, 0.3)"
                  }
                ]
              }
            },
            rippleEffect: {
              show: true,
              brushType: "stroke",
              scale: 2.5,
              period: 4
            }
          }
        ],
        legend: [
          {
            data: ["产量"],
            show: false,
            padding: 5,
            itemGap: 10,
            itemWidth: 25,
            itemHeight: 14,
            backgroundColor: "transparent",
            borderColor: "#704e33",
            borderRadius: 0,
            pageButtonItemGap: 5,
            pageButtonPosition: "end",
            pageFormatter: "{current}/{total}",
            pageIconColor: "#49370c",
            pageIconInactiveColor: "#aaa",
            pageIconSize: 15,
            animationDurationUpdate: 800,
            selector: false,
            selectorPosition: "auto",
            selectorItemGap: 7,
            selectorButtonGap: 10
          }
        ],
        tooltip: {
          show: true,
          trigger: "item",
          axisPointer: {
            type: "line"
          },
          textStyle: {
            fontSize: 16,
          },
          borderWidth: 0,
          padding: 5,
          order: "seriesAsc"
        },
        xAxis: [
          {
            show: true,
            scale: false,
            nameLocation: "end",
            nameGap: 15,
            gridIndex: 0,
            inverse: false,
            offset: 0,
            splitNumber: 5,
            minInterval: 0,
            splitLine: {
              show: false,
              lineStyle: {
                show: false,
                width: 2,
                color: 'rgba(255,255,255,0.5)',
                opacity: 1,
                curveness: 0,
                type: "solid"
              }
            },
            data: this.xAxisData,
            axisLabel: {
              show: true,
              color: "#545454", // 设置 X 轴标签颜色为黑色
              fontFamily: 'LiXukeShufa', // 使用自定义字体
              fontSize: 14 // 使用视口宽度单位，字体大小为视口宽度的 2%
            },

            axisLine: {
              show: true,
              lineStyle: {
                color: "rgba(255,255,255,0.5)", // 设置 X 轴线条为白色
                width: 1.5, // 线条宽度
              }
            },
          }
        ],
        yAxis: [
          {
            show: true, // 保留 Y 轴
            scale: false,
            nameLocation: "end",
            nameGap: 15,
            gridIndex: 0,
            inverse: false,
            offset: 0,
            splitNumber: 5,
            minInterval: 0,
            splitLine: {
              show: false,
              lineStyle: {
                show: false,
                width: 2,
                color: 'rgba(255,255,255,0.5)',
                opacity: 1,
                curveness: 0,
                type: "solid"
              }
            },
            axisLabel: {
              show: false // 隐藏 Y 轴的数字标签
            }
          }
        ],

        title: [
          {
            show: false,
            text: this.title,
            left: "6px",
            padding: 5,
            itemGap: 10,
            textAlign: "auto",
            textVerticalAlign: "auto",
            triggerEvent: false,
            textStyle: {
              color: "brown",
              fontWeight: "bold"
            }
          }
        ]
      };

      if (this.backgroundColorImage) {
        option.backgroundColor.image.src = this.backgroundColorImage;
      }

      chart.setOption(option);
    }
  }
};
</script>

<style scoped>
@font-face {
  font-family: 'LiXukeShufa';
  src: url('@/assets/font/李旭科书法.TTF') format('truetype');
}
</style>

