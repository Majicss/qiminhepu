<template>
  <div ref="chart" class="chart-container"></div>
</template>

<script>
import chinaJson from '@/assets/china.json'; // 引入 china.json 文件
import * as echarts from 'echarts';

export default {
  name: 'EChartsMap',
  props: {
    mapData: {
      type: Object,
      required: true,
    },
  },
  mounted() {
    console.log('mapData:', this.mapData); // 打印 mapData 以进行调试
    this.initChart();
  },
  methods: {
    initChart() {

      try {
        // 注册中国地图数据
        echarts.registerMap('china', chinaJson);

        const chart = echarts.init(this.$refs.chart, 'white', { renderer: 'canvas' });

        const option = {
          backgroundColor: "transparent",
          series: [
            {
              type: "map",
              name: "大规模分布",
              label: {
                show: false, // 不显示标注
              },
              map: "china",
              data: Object.entries(this.mapData).map(([name, value]) => ({
                name,
                value,
                itemStyle: {

                  areaColor: 'rgba(136,82,46,0.2)',
                },
              })),
              roam: true,
              aspectScale: 0.75,
              selectedMode: false,
              zoom: 1.1,
              center: [133, 30],
              zlevel: 0,
              z: 2,
              rippleEffect: {
                show: true,
                brushType: "stroke",
                scale: 2.5,
                period: 4
              },
              itemStyle: {
                areaColor: 'rgb(211, 198, 181,0.6)',

                borderColor: 'rgba(255,255,255,0.4)', // 设置边框颜色
                borderWidth: 0.5,
              },
              emphasis: {
                itemStyle: {
                  areaColor: 'rgba(142,98,64,0.8)',

                }
              }
            }
          ],
          tooltip: {
            show: true,
            trigger: "item",
            triggerOn: "mousemove|click",
            axisPointer: {
              type: "line"
            }
          },
        };

        chart.setOption(option);
      } catch (error) {
        console.error("Error initializing chart:", error);
      }
    }
  }
};
</script>

<style scoped>
.chart-container {
  width: 100%;
  height: 200%;
}
</style>

