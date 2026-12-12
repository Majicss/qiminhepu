<template>
  <div :id="chartId" class="chart-container" :style="{ width: width, height: height }"></div>
</template>

<script>
import * as echarts from 'echarts';

export default {
  props: {
    chartId: {
      type: String,
      required: true
    },
    width: {
      type: String,
      default: '700px'
    },
    height: {
      type: String,
      default: '350px'
    },
    chartData: {
      type: Object,
      required: true
    }
  },
  mounted() {
    this.initChart();
  },
  methods: {
    initChart() {
      const chart = echarts.init(document.getElementById(this.chartId), 'essos', { renderer: 'svg' });
      const option = {
        backgroundColor: "rgba(253,245,230,0)",
        animation: true,
        series: [
          {
            type: "pie",
            name: this.chartData.title,
            colorBy: "data",
            legendHoverLink: true,
            selectedMode: false,
            selectedOffset: 10,
            clockwise: true,
            startAngle: 90,
            minAngle: 0,
            minShowLabelAngle: 0,
            avoidLabelOverlap: true,
            stillShowZeroSum: true,
            percentPrecision: 2,
            showEmptyCircle: true,
            emptyCircleStyle: {
              color: "lightgray",
              borderColor: "#000",
              borderWidth: 1,
              borderType: "solid",
              borderDashOffset: 0,
              borderCap: "butt",
              borderJoin: "bevel",
              borderMiterLimit: 10,
              opacity: 1
            },
            data: this.chartData.data,
            radius: ["0%", "75%"],
            center: ["50%", "50%"],
            label: {
              show: true,
              color: "#8B4513",
              margin: 8,
              fontWeight: "bold",
              formatter: "{b}",  // 只显示名称（标签名）
              valueAnimation: false,
              position: 'inside',  // 设置标签在扇形内显示
              fontSize: 12  // 调整字体大小，确保可以显示
            },

            labelLine: {
              show: true,
              length: 15,
              length2: 15,
              smooth: false,
              minTurnAngle: 90,
              maxSurfaceAngle: 90
            },
            itemStyle: {
              borderColor: 'rgb(110,77,51)',
              borderWidth: 1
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
            show: false,  // 将此处设置为false来隐藏图例
            data: this.chartData.legendData,
            type: "scroll",
            right: "20px",
            orient: "vertical",
            padding: 5,
            itemGap: 10,
            itemWidth: 25,
            itemHeight: 14,
            textStyle: {
              color: "#8B4513"
            },
            backgroundColor: "transparent",
            borderColor: "rgba(67,9,9,0.9)",
            borderRadius: 0,
            pageButtonItemGap: 5,
            pageButtonPosition: "end",
            pageFormatter: "{current}/{total}",
            pageIconColor: "#2f4554",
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
          showContent: true,
          alwaysShowContent: false,
          enterable: false,
          confine: false,
          appendToBody: false,
          transitionDuration: 0.4,
          formatter: "{b}: {c} ({d}%)",
          textStyle: {
            color: "white"
          },
          backgroundColor: "rgba(139, 69, 19, 0.7)",
          borderColor: "#DAA520",
          borderWidth: 1,
          padding: 5,
          order: "seriesAsc"
        },
        color: this.chartData.colors || ["#FFD700", "#CCCCCC", "#CCCCCC"], // 使用传入的颜色数组，默认颜色
        title: [
          {
            show: false,
            text: this.chartData.title,
            left: "center",
            padding: 5,
            itemGap: 10,
            textAlign: "auto",
            textVerticalAlign: "auto",
            triggerEvent: false,
            textStyle: {
              color: "#8B4513",
              fontWeight: "bold",
              fontSize: 16
            }
          }
        ]
      };
      chart.setOption(option);
    }
  }
};
</script>

<style scoped>
.chart-container {
  width: 100%;
  height: 100%;
}
</style>




