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
    mapData: {
      type: Object,
      required: true
    }
  },
  mounted() {
    this.initChart();
  },
  methods: {
    initChart() {
      const chartDom = document.getElementById(this.chartId);
      const myChart = echarts.init(chartDom, 'essos', { renderer: 'canvas' });

      const option = {
        animation: true,
        animationThreshold: 2000,
        animationDuration: 1000,
        animationEasing: 'cubicOut',
        animationDelay: 0,
        animationDurationUpdate: 300,
        animationEasingUpdate: 'cubicOut',
        animationDelayUpdate: 0,
        aria: {
          enabled: false
        },
        series: [
          {
            type: 'pie',
            name: '作物生长周期',
            colorBy: 'data',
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
              color: 'lightgray',
              borderColor: '#000',
              borderWidth: 0,
              borderType: 'solid',
              borderDashOffset: 0,
              borderCap: 'butt',
              borderJoin: 'bevel',
              borderMiterLimit: 10,
              opacity: 1
            },

            radius: ['40%', '70%'],
            center: ['50%', '60%'],
            label: {
              show: true,
              position: 'outside',
              margin: 8,
              formatter: '{b|{b}}',
              rich: {
                b: {
                  color: '#8B4513',
                  fontSize: 12,
                  fontWeight: 'bold',
                  align: 'center'
                }
              },
              valueAnimation: false
            },
            labelLine: {
              show: true,
              showAbove: false,
              length: 15,
              length2: 15,
              smooth: false,
              minTurnAngle: 90,
              maxSurfaceAngle: 90
            },
            itemStyle: {
              borderColor: 'rgba(255,255,255,0.5)',
              borderWidth: 1,
              color: function(params) {
                // 自定义颜色数组
                const colorList = [ 'rgba(219,200,185,0.8)',
                  'rgba(179,174,0,0.11)',
                  'rgba(145,105,70,0.9)',
                  'rgba(109,78,50,0.9)',
                  'rgb(146,104,71)',
                  'rgb(110,77,51)',  ];    return colorList[params.dataIndex % colorList.length];
              }
            },
            rippleEffect: {
              show: true,
              brushType: 'stroke',
              scale: 2.5,
              period: 4
            },
            data: this.mapData.stages
          }
        ],
        legend: [
          {
            data: this.mapData.legendData,
            selected: {},
            show: false,
            left: 'center',
            top: 'bottom',
            orient: 'horizontal',
            padding: 5,
            itemGap: 10,
            itemWidth: 25,
            itemHeight: 14,
            textStyle: {
              color: '#8B4513' // 修改图例文字颜色
            },
            backgroundColor: 'transparent',
            borderColor: '#ccc',
            borderRadius: 0,
            pageButtonItemGap: 5,
            pageButtonPosition: 'end',
            pageFormatter: '{current}/{total}',
            pageIconColor: '#2f4554',
            pageIconInactiveColor: '#aaa',
            pageIconSize: 15,
            animationDurationUpdate: 800,
            selector: false,
            selectorPosition: 'auto',
            selectorItemGap: 7,
            selectorButtonGap: 10
          }
        ],
        tooltip: {
          show: true,
          trigger: 'item',
          triggerOn: 'mousemove|click',
          axisPointer: {
            type: 'line'
          },
          showContent: true,
          alwaysShowContent: false,
          showDelay: 0,
          hideDelay: 100,
          enterable: false,
          confine: false,
          appendToBody: true, // 使 Tooltip 脱离区域显示
          transitionDuration: 0.4,
          formatter: '{a} <br/>{b}: {c}天 ({d}%)',
          textStyle: {
            color: '#FFF'
          },
          backgroundColor: 'rgba(139, 69, 19, 0.7)',
          borderColor: '#DAA520',
          borderWidth: 0,
          padding: 5,
          order: 'seriesAsc',
          position: (point, params, dom, rect, size) => {
            const [x, y] = point;
            const tooltipWidth = size.contentSize[0];
            const tooltipHeight = size.contentSize[1];

            // 设置 Tooltip 的位置，确保脱离图表区域显示
            let posX = x + 20; // X 偏移量
            let posY = y - tooltipHeight - 20; // Y 偏移量

            // 判断 Tooltip 是否超出屏幕边缘，并调整位置
            if (posX + tooltipWidth > window.innerWidth) {
              posX = x - tooltipWidth - 20; // 如果超出屏幕右边缘，调整为左边
            }
            if (posY < 0) {
              posY = y + 20; // 如果超出屏幕上边缘，调整为下边
            }

            return [posX, posY];
          }
        },

        title: [
          {
            show: false,
            text: '作物生长周期圆形时间轴',
            target: 'blank',
            subtarget: 'blank',
            left: 'center',
            top: '5%',
            padding: 5,
            itemGap: 10,
            textAlign: 'auto',
            textVerticalAlign: 'auto',
            triggerEvent: false,
            textStyle: {
              color: '#8B4513',
              fontWeight: 'bold',
              fontSize: 20
            }
          }
        ]
      };

      myChart.setOption(option);
    }
  }
};
</script>

<style scoped>
.chart-container {
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  position: relative;
  overflow: hidden;
}
</style>




