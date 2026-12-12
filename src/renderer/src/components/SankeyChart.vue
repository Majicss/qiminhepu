<template>
  <div ref="sankeyChart" style="width: 80%; height: 25vh;"></div>
</template>

<script>
import * as echarts from 'echarts';
import { nextTick } from 'vue';

export default {
  props: {
    data: {
      type: Array,
      required: true
    }
  },
  mounted() {
    this.initChart();
  },
  methods: {
    async initChart() {
      await nextTick(); // 确保DOM元素已经挂载

      const chart = echarts.init(this.$refs.sankeyChart);

      const nodes = [];
      const links = [];

      // 合并左侧所有节点为一个 "青圃类型" 节点
      const sourceNode = { name: ' ', x: 5, y: 50 }; // 左边节点位置
      nodes.push(sourceNode);

      // 处理每个青圃的数据
      this.data.forEach(qingpu => {
        qingpu.transformData.forEach(transform => {
          const targetNodeName = ` ${transform.type}`;
          const targetNode = { name: targetNodeName, x: 95, y: Math.random() * 80 + 10 }; // 右边节点位置
          if (!nodes.some(node => node.name === targetNodeName)) {
            nodes.push(targetNode);
          }
          links.push({
            source: sourceNode.name,
            target: targetNodeName,
            value: transform.value
          });
        });
      });

      // 强制左侧节点重叠
      nodes.forEach(node => {
        if (node.name === ' ') {
          node.x = 5;  // 所有左侧节点在 x=5 位置重叠
          node.y = 50; // y 轴保持固定
        }
      });

      // 确定最左边和最右边的节点
      const minX = Math.min(...nodes.map(node => node.x));
      const maxX = Math.max(...nodes.map(node => node.x));

      const option = {
        tooltip: {
          trigger: 'item', // 鼠标悬停时显示该项的信息
          formatter: function (params) {
            if (params.dataType === 'edge') {
              return `${params.data.target}: ${params.data.value}%`; // 显示连接信息
            }
            return ''; // 不显示节点信息
          }
        },
        series: {
          type: 'sankey',
          layout: 'none',
          emphasis: {
            focus: 'adjacency'
          },
          data: nodes.map(node => {
            let color;
            if (node.x === minX) {
              color = 'rgba(255,255,255,0.5)'; // 最左边的节点颜色
            } else if (node.x === maxX) {
              color = 'rgba(255,255,255,0)'; // 最右边的节点颜色
            } else {
              color = new echarts.graphic.LinearGradient(0, 0, 1, 0, [
                {offset: 0, color: '#ffffff'}, // 浅色
                {offset: 1, color: '#3498db'}  // 深色
              ]);
            }
            return {
              ...node,
              itemStyle: {
                color: color,
                borderColor: color, // 设置节点边框颜色与填充颜色一致
                borderWidth: 0,     // 去除边框
                fontSize: 12,       // 设置字体大小
                fontFamily: '李旭科书法' // 设置字体族
              }
            };
          }),
          links: links.map(link => ({
            ...link,
            lineStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
                {offset: 0, color: "rgba(205,185,157,0.3)"}, // 源节点颜色
                {offset: 1, color: "rgba(122,60,17,0.9)"}   // 目标节点颜色
              ]),
              curveness: 0.5,
              opacity: 0.6, // 设置透明度
              width: 10 // 设置连接线宽度
            }
          })),
          nodeWidth: 15, // 增加节点宽度
          nodeGap: 60,    // 增加节点间隔
          nodeHeight: 30, // 设置节点高度
          layoutIterations: 32,
          draggable: false,
          nodeAlign: 'left', // 节点左对齐
          label: {
            fontSize: 17,   // 设置标签字体大小
            fontFamily: '李旭科书法', // 设置标签字体族
            color: 'rgba(67,9,9,0.8)' // 设置标签文字颜色
          },
          emphasis: {
            itemStyle: {
              color: function (params) {
                if (params.data.x === minX) {
                  return '#ffffff'; // 最左边的节点颜色
                } else if (params.data.x === maxX) {
                  return params.data.itemStyle.color; // 最右边的节点颜色保持不变
                } else {
                  return '#f39c12'; // 单一颜色
                }
              },
              borderWidth: 0 // 去除边框
            },
            label: {
              show: true,
              color: '#fff', // 悬停时标签颜色
              fontSize: 12,   // 设置悬停时标签字体大小
              fontFamily: '李旭科书法' // 设置悬停时标签字体族
            }
          }
        }
      };

      chart.setOption(option);
    }
  }
};
</script>

<style scoped>
@font-face {
  font-family: '李旭科书法';
  src: url('@/assets/font/李旭科书法.TTF') format('truetype');
}

</style>

