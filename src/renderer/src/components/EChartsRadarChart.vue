<template>
  <div ref="radarChart" style="width: 85%; height: 85%;"></div>
</template>

<script>
import * as echarts from 'echarts';

export default {
  name: 'RadarChart',
  props: {
    cropData: {
      type: Array,
      required: true,
    },
  },
  mounted() {
    this.initChart();
  },
  methods: {
    initChart() {
      const chart = echarts.init(this.$refs.radarChart);
      const option = {
        tooltip: {
          trigger: 'item',
          formatter: (params) => {
            if (params.componentType === 'series') {
              let tooltipContent = '';
              params.value.forEach((value, index) => {
                tooltipContent += `${option.radar.indicator[index].name}: ${value}<br/>`;
              });
              return tooltipContent;
            }
            return '';
          },
        },
        radar: {
          indicator: [
            { name: '时令', max: 100 },
            { name: '收割', max: 100 },
            { name: '锄地', max: 100 },
            { name: '灌溉', max: 100 },
            { name: '土壤', max: 100 },
          ],
          axisName: {
            textStyle: {
              fontFamily: 'MoMoYaShi',
              color: 'rgba(122,60,17,0.5)',
              fontSize: 14,
              fontWeight: 'normal',
            },
            distance: 6,
          },
          splitArea: {
            areaStyle: {
              color: 'rgba(255, 255, 255, 0.05)',  // 这里调节透明度
            },
          },
          splitLine: {
            lineStyle: {
              color: 'rgba(255, 255, 255, 0.4)',  // 设置网格线颜色
              width: 2,  // 设置网格线粗细
            },
          },
        },
        series: [
          {
            name: '作物指标',
            type: 'radar',
            data: [
              {
                value: this.cropData && this.cropData.map(value => (value === 0 || value === null ? null : value)),  // 替换掉为 0 或 null 的数据点
                lineStyle: {
                  color: 'rgba(133,60,34,0.3)',
                },
                areaStyle: {
                  color: new echarts.graphic.LinearGradient(0, 0, 1, 1, [
                    { offset: 1, color: "rgba(210, 180, 140, 0.3)" },
                    { offset: 0, color: "rgba(122,60,17,0.9)" },
                  ]),
                },
                symbol: 'none', // 这将隐藏数据点的标记
              },
            ],
          },
        ],
        textStyle: {
          fontFamily: 'MoMoYaShi',
          color: "#590b0b",
          fontSize: 11,
        },
      };

      chart.setOption(option);

      chart.on('mouseover', (params) => {
        if (params.componentType === 'series') {
          const dataIndex = params.dataIndex;
          const indicatorIndex = params.seriesIndex;
          const indicatorName = option.radar.indicator[indicatorIndex].name;
          const indicatorValue = params.value[indicatorIndex];
          this.$emit('hovered-indicator', { name: indicatorName, value: indicatorValue });
        }
      });

      chart.on('mouseout', () => {
        this.$emit('hovered-indicator', null);
      });
    },
  },
};
</script>

<style scoped>
@font-face {
  font-family: 'MoMoYaShi';
  src: url('@/assets/font/默陌雅诗手迹.TTF') format('truetype');
}

.echarts {
  font-family: 'MoMoYaShi', sans-serif;
}
</style>

