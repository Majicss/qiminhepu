<template>
  <div :id="chartId" class="bubble-chart-container" :style="{ width: width, height: height }"></div>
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

    },
    height: {
      type: String,

    },
    bubbleData: {
      type: Array,
      required: true
    }
  },
  mounted() {
    this.initChart();
  },
  methods: {
    initChart() {
      const chartDom = document.getElementById(this.chartId);
      const myChart = echarts.init(chartDom, null, {
        renderer: 'canvas',
        useDirtyRect: false
      });

      const option = {
        grid: {
          left: "25%",
          top: "25%",
          bottom: "30%",
          right: "25%",
        },
        xAxis: {
          show: false,
          splitLine: false,
        },
        yAxis: {
          show: false,
          splitLine: false,
        },
        series: [
          ...this.bubbleData.map((dataItem, index) => ({
            name: `${index + 1}`,
            data: [dataItem],
            type: "scatter",
            symbolSize: function (data) {
              return data[2];
            },
            label: {
              show: true,
              color: "#173e3e",
              formatter: function (param) {
                return param.data[3];
              },
              position: "inside",
            },
            itemStyle: {
              shadowBlur: 10,
              shadowColor: "rgba(200,230,251,0.5)", // 金色阴影
              shadowOffsetY: 5,
              color: new echarts.graphic.RadialGradient(0.4, 0.3, 1, [
                {
                  offset: 0,
                  color: ["#72c8ef", "#95cac5", "#7fc8c0", "#bee2d9"][index % 4], // 不同颜色
                },
                {
                  offset: 1,
                  color: ["#688f7f", "#6e9591", "#3f6c81", "#bee2d9"][index % 4],// 对应暗色
                },
              ]),
            },
          }))
        ],
      };

      myChart.setOption(option);

      window.addEventListener('resize', myChart.resize);
    }
  }
};
</script>

<style scoped>
.bubble-chart-container {
  background-size: cover;
  background-repeat: no-repeat;
  position: relative;
  overflow: hidden;
}
</style>

