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
      default: '800px'
    },
    height: {
      type: String,
      default: '600px'
    },
    chartData: {
      type: Object,
      required: true
    }
  },
  mounted() {
    console.log('RoseChart mounted with data:', this.chartData); // 调试信息
    this.initChart();
  },
  methods: {
    initChart() {
      const chartDom = document.getElementById(this.chartId);
      if (!chartDom) {
        console.error(`Element with id ${this.chartId} not found`);
        return;
      }

      const myChart = echarts.init(chartDom, 'essos', { renderer: 'canvas' });

      const option = {
        angleAxis: {
          type: 'category',
          data: this.chartData.series[0].data.map(item => item.name),
          startAngle: 75,
          axisLine: {
            show: false // 删除角度轴的线条
          },
          axisTick: {
            show: false // 删除角度轴的刻度线
          },
          splitLine: {
            show: false // 删除角度轴的背景线条
          },
          axisLabel: {
            show: false
          },
        },
        radiusAxis: {
          axisLine: {
            show: false // 删除半径轴的线条
          },
          axisTick: {
            show: false // 删除半径轴的刻度线
          },
          splitLine: {
            show: false // 删除半径轴的背景线条
          },
          axisLabel: {
            show: false // 删除半径轴的标签
          }
        },
        polar: {
          center: ['23%', '50%'], // 设置初始中心位置（50% 50%表示居中）
          radius: '145vw' // 设置初始半径大小，可以调节缩放
        },
        series: [
          {
            coordinateSystem: 'polar',
            name: this.chartData.title,
            type: 'bar',
            data: this.chartData.series[0].data.map((item, index) => ({
              value: item.value,
              name: item.name, // 添加名称以便于显示
              itemStyle: {
                color: this.getColor(index) // 设置颜色
              }
            })),
            label: {
              show: true, // 显示标签
              position: 'outside', // 标签位置设置为外部
              formatter: '{b}', // 标签内容格式化
              align: 'center',
              textStyle: {
                fontFamily: '宋体', // 设置标签字体
                color: 'rgba(66,13,13,0.9)', // 设置字体颜色
                fontSize: 14, // 设置字体大小
              }
            },
            labelLine: {
              show: true, // 显示引导线
              length: 20, // 引导线第一段长度
              length2: 30, // 引导线第二段长度
              lineStyle: {
                color: '#aaa', // 引导线颜色
                width: 1, // 引导线宽度
                type: 'solid' // 引导线类型
              },
              smooth: true // 平滑曲线
            },
            showBackground: true,
            backgroundStyle: {
              color: 'rgba(0, 0, 0, 0)' // 背景透明
            }
          }
        ],
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'shadow'
          },
          formatter: '{b}: {c}'
        }
      };

      console.log('Setting chart options:', option); // 调试信息
      myChart.setOption(option);
    },

    // 获取颜色方法（可自定义颜色数组）
    getColor(index) {
      const colors = [
        '#d4ebe8',
        '#b8ded7',
        '#9cd4c7',
        '#83caba',
        '#6bc2af',
      ];
      return colors[index % colors.length]; // 循环使用颜色
    }
  }
};
</script>

<style scoped>
@font-face {
  font-family: '李旭科书法';
  src: url('@/assets/font/李旭科书法.TTF') format('truetype');
}

@font-face {
  font-family: '宋体';
  src: url('@/assets/font/simsun.ttf') format('truetype');
}
.chart-container {
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  position: relative;
  overflow: hidden;
}
</style>




