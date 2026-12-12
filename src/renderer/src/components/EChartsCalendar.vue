<template>
  <div ref="chart" class="chart-container" style="width:100%; height:400px;"></div>
</template>

<script>
import * as echarts from 'echarts';

export default {
  name: 'WheatPlantingCalendar',
  props: {
    calendarData: {
      type: Array,
      required: true,
    },
  },
  mounted() {
    this.initChart();
  },
  methods: {
    initChart() {

      const chart = echarts.init(this.$refs.chart, 'white', { renderer: 'canvas' });

      // 找到最大值
      const maxData = Math.max(...this.calendarData.map(item => item.value));

      // 设置颜色和label显示规则
      const option = {
        animation: true,
        animationThreshold: 2000,
        animationDuration: 1000,
        animationEasing: "cubicOut",
        animationDelay: 0,
        animationDurationUpdate: 300,
        animationEasingUpdate: "cubicOut",
        animationDelayUpdate: 0,
        aria: {
          enabled: false
        },
        color: [
          "rgba(210, 180, 140, 0.5)",  // 默认颜色
          "rgba(210, 180, 140, 0.5)",
          "rgba(210, 180, 140, 0.5)",
          "rgba(210, 180, 140, 0.5)",
          "rgba(210, 180, 140, 0.5)",
          "rgba(210, 180, 140, 0.5)",
          "rgba(210, 180, 140, 0.5)",
          "rgba(136,82,46,0.8)",  // 特殊颜色，用于最大值
          "rgba(210, 180, 140, 0.5)",
          "rgba(210, 180, 140, 0.5)",
          "rgba(210, 180, 140, 0.5)",
          "rgba(210, 180, 140, 0.5)"
        ],
        series: [
          {
            type: "pie",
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
              borderWidth: 0,
              borderType: "solid",
              borderDashOffset: 0,
              borderCap: "butt",
              borderJoin: "bevel",
              borderMiterLimit: 10,
              opacity: 1
            },
            data: this.calendarData.map(item => ({
              ...item,
              itemStyle: {
                normal: {
                  borderColor: "rgba(255,255,255,0.5)",
                  borderWidth: 2,
                  color: item.value === maxData ? "rgba(136, 82, 46, 0.8)" : "rgba(210, 180, 140, 0.5)", // 这里根据最大值设置颜色
                },
                emphasis: {
                  shadowBlur: 10,
                  shadowOffsetX: 0,
                  shadowColor: "rgba(0, 0, 0, 0.5)"
                }
              },
              label: item.value === maxData ? { // 仅在最大值时显示label
                show: true,
                position: "inside", // 在圆形图标内部显示
                color: "white", // 文字颜色
                fontSize: 14,
                formatter: `{b}` // 仅显示月份
              } : { show: false } // 非最大值的label不显示
            })),
            radius: ["30%", "70%"], // 适当调整半径
            center: ["50%", "50%"],
            labelLine: {
              show: true,
              length: 15, // 标签线的长度
              length2: 15,
              smooth: false,
              minTurnAngle: 90, // 最小的旋转角度
              maxSurfaceAngle: 90 // 最大的旋转角度
            },
            rippleEffect: {
              show: true,
              brushType: "stroke",
              scale: 2.5,
              period: 4
            }
          }
        ],
        legend: {
          show: false, // 隐藏左下方的月份标识
        },
        tooltip: {
          show: true,
          trigger: "item",
          triggerOn: "mousemove|click",
          axisPointer: {
            type: "line"
          },
          showContent: true,
          alwaysShowContent: false,
          showDelay: 0,
          hideDelay: 100,
          enterable: false,
          confine: false,
          appendToBody: false,
          transitionDuration: 0.4,
          textStyle: {
            fontSize: 14
          },
          borderWidth: 0,
          padding: 5,
          order: "seriesAsc"
        },
        title: [
          {
            show: true,
            target: "blank",
            subtarget: "blank",
            left: "center",
            padding: 5,
            itemGap: 10,
            textAlign: "auto",
            textVerticalAlign: "auto",
            triggerEvent: false,
            textStyle: {
              color: "brown",
              fontWeight: "bold",
              fontSize: 20
            }
          }
        ],
        graphic: [
          {
            type: "text",
            $action: "merge",
            rotation: 0,
            left: "center",
            top: "45%",
            bounding: "all",
            z: 100,
            zlevel: 0,
            silent: false,
            invisible: false,
            ignore: false,
            cursor: "pointer",
            draggable: false,
            progressive: false,
            width: 0,
            height: 0,
            style: {
              text: "播种期",
              x: 0,
              y: 0,
              font: "bold 18px 'Microsoft YaHei'",
              fontSize: 0,
              textAlign: "left",
              fill: "brown",
              line_width: 0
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
  width: 200vw;
  height: 200vw;
}
</style>

