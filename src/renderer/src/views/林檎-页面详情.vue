<template>
  <div class="page-container">
    <button @click="goToHome" class="back-to-home-button">
      返回目录
    </button>
    <div class="map">规模分布图</div>
    <div class="shengzhang">生长周期图</div>
    <div class="zhongzhi">种植方式图</div>
    <div class="linqin-name" :style="namePositionStyle">
      {{ selectedlinqin.name }}
    </div>
    <div class="chapter-detail" :style="{ backgroundImage: `url(${backgroundImage})` }">
      <div v-if="islinqinChapter" class="linqin-chapter">

        <div class="left-section">
          <div class="map-container">
            <EChartsMap :map-data="getMapData(selectedlinqin.name)" />
          </div>
          <!-- 将 PieChart 组件放在左下角 -->
          <div class="pie-chart-container">
            <PieChart
              chart-id="pie-chart"
              :width="'100px'"
              :height="'100px'"
              :map-data="selectedlinqin.productionData"
            />
          </div>
        </div>
        <div class="chart-container">
          <div class="right-section">
            <GoldenPie
              chart-id="golden-pie-chart"
              :width="'20vw'"
              :height="'20vw'"
              :chart-data="selectedlinqin.chartData"
            />

            <div class="xiaotubiao">
              <div class="image-container">
                <img :src="selectedlinqin.tubiao" alt="tubiao" />
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
// 导入图片
import backgroundImg from '@/assets/background.jpg';
import zaoImg from '@/assets/林檎/枣.jpg';
import zaoli from '@/assets/林檎-小图标/枣.png';
import lizi2 from'@/assets/林檎/栗.jpg';
import lizi2li from '@/assets/林檎-小图标/栗.png';
import taonai from'@/assets/林檎/桃奈.jpg';
import taonaili from '@/assets/林檎-小图标/桃柰.png';
import lizi1 from'@/assets/林檎/李.jpg';
import lizi1li from '@/assets/林檎-小图标/李.png';
import nai from'@/assets/林檎/苹果.jpg';
import naili from '@/assets/林檎-小图标/柰.png';
import shi from'@/assets/林檎/柿.jpg';
import shili from '@/assets/林檎-小图标/柿.png';
import shiliu from'@/assets/林檎/石榴.jpg';
import shiliuli from '@/assets/林檎-小图标/石榴.png';
import jiao from'@/assets/林檎/椒.png';
import jiaoli from '@/assets/林檎-小图标/椒.png';
import zhuyu from'@/assets/林檎/茱萸.jpg';
import zhuyuli from '@/assets/林檎-小图标/茱萸.png';

import EChartsMap from '@/components/Map3.vue';
import PieChart from '@/components/Pie1.vue'; // 引入 PieChart 组件
import GoldenPie from '@/components/GoldenPie.vue'; // 引入 GoldenPie 组件


export default {
  components: {
    EChartsMap,
    PieChart, // 注册 PieChart 组件
    GoldenPie // 注册 GoldenPie 组件
  },
  data() {
    return {
      selectedlinqin: null,
      backgroundImage: backgroundImg,
      treeImage: zaoImg,
      linqins: [
        {
          id: 33,
          name: '枣',
          background: zaoImg,
          tubiao: zaoli,
          description: "桑柘是一种重要的经济林木，其叶可养蚕，木材可制器具。",
          productionData: {
            legendData: ["种子处理", "播种", "幼苗期", "生长期", "开花期", "结果期", "收获"],
            stages: [
              { name: "种植期", value: 15},
              {name: "播种期", value: 10},
              {name: "生长期", value: 45},
              {name: "开花期", value: 15},
              {name: "结果期", value: 90},
              {name: "收获期", value: 20}
            ]
          },
          chartData: {

            data: [
              {name: "嫁接", value: 33.3},
              {name: "扦插", value: 33.3},
              {name: "直接种植", value: 33.3}
            ],
            legendData: ["嫁接", "扦插", "直接种植"],
            colors: ['rgba(235,231,227,0.8)', "rgb(157,122,86)", 'rgba(235,231,227,0.8)',] // 添加颜色数组
          }
        },
        {
          id: 34,
          name: '桃柰',
          background: taonai,
          tubiao: taonaili,
          description: "桑柘是一种重要的经济林木，其叶可养蚕，木材可制器具。",
          productionData: {
            legendData: ["种子处理", "播种", "幼苗期", "生长期", "开花期", "结果期", "收获"],
            stages: [

              {name: "种植期", value: 15},
              {name: "播种期", value: 10},
              {name: "生长期", value: 40},
              {name: "开花期", value: 10},
              {name: "结果期", value: 60},
              {name: "收获期", value: 20}
            ]
          },
          chartData: {

            data: [
              {name: "嫁接", value: 33.3},
              {name: "扦插", value: 33.3},
              {name: "直接种植", value: 33.3}
            ],
            legendData: ["嫁接", "扦插", "直接种植"],
            colors: ['rgba(235,231,227,0.8)', 'rgba(235,231,227,0.8)', "rgb(157,122,86)",] // 添加颜色数组
          }
        },
        {
          id: 35,
          name: '李',
          background: lizi1,
          tubiao: lizi1li,
          description: "桑柘是一种重要的经济林木，其叶可养蚕，木材可制器具。",
          productionData: {
            legendData: ["种子处理", "播种", "幼苗期", "生长期", "开花期", "结果期", "收获"],
            stages: [

              {name: "种植期", value: 15},
              {name: "播种期", value: 10},
              {name: "生长期", value: 40},
              {name: "开花期", value: 10},
              {name: "结果期", value: 50},
              {name: "收获期", value: 15}
            ]
          },
          chartData: {

            data: [
              {name: "嫁接", value: 33.3},
              {name: "扦插", value: 33.3},
              {name: "直接种植", value: 33.3}
            ],
            legendData: ["嫁接", "扦插", "直接种植"],
            colors: ['rgba(235,231,227,0.8)', "rgb(157,122,86)", 'rgba(235,231,227,0.8)',] // 添加颜色数组
          }
        },
        {
          id: 38,
          name: '栗',
          background: lizi2,
          tubiao: lizi2li,
          description: "桑柘是一种重要的经济林木，其叶可养蚕，木材可制器具。",
          productionData: {
            legendData: ["种子处理", "播种", "幼苗期", "生长期", "开花期", "结果期", "收获"],
            stages: [

              {name: "种植期", value: 20},
              {name: "播种期", value: 15},
              {name: "生长期", value: 60},
              {name: "开花期", value: 20},
              {name: "结果期", value: 90},
              {name: "收获期", value: 30}
            ]
          },
          chartData: {

            data: [
              {name: "嫁接", value: 33.3},
              {name: "扦插", value: 33.3},
              {name: "直接种植", value: 33.3}
            ],
            legendData: ["嫁接", "扦插", "直接种植"],
            colors: ['rgba(235,231,227,0.8)', 'rgba(235,231,227,0.8)', "rgb(157,122,86)"] // 添加颜色数组
          }
        },
        {
          id: 39,
          name: '柰',
          background: nai,
          tubiao: naili,
          description: "桑柘是一种重要的经济林木，其叶可养蚕，木材可制器具。",
          productionData: {
            legendData: ["种子处理", "播种", "幼苗期", "生长期", "开花期", "结果期", "收获"],
            stages: [

              {name: "种植期", value: 15},
              {name: "播种期", value: 10},
              {name: "生长期", value: 50},
              {name: "开花期", value: 15},
              {name: "结果期", value: 80},
              {name: "收获期", value: 25}
            ]
          },
          chartData: {

            data: [
              {name: "嫁接", value: 33.3},
              {name: "扦插", value: 33.3},
              {name: "直接种植", value: 33.3}
            ],
            legendData: ["嫁接", "扦插", "直接种植"],
            colors: ['rgba(235,231,227,0.8)', "rgb(157,122,86)", 'rgba(235,231,227,0.8)'] // 添加颜色数组
          }
        },
        {
          id: 40,
          name: '柿',
          background: shi,
          tubiao: shili,
          description: "桑柘是一种重要的经济林木，其叶可养蚕，木材可制器具。",
          productionData: {
            legendData: ["种子处理", "播种", "幼苗期", "生长期", "开花期", "结果期", "收获"],
            stages: [

              {name: "种植期", value: 15},
              {name: "播种期", value: 10},
              {name: "生长期", value: 50},
              {name: "开花期", value: 20},
              {name: "结果期", value: 90},
              {name: "收获期", value: 30}
            ]
          },
          chartData: {

            data: [
              {name: "嫁接", value: 33.3},
              {name: "扦插", value: 33.3},
              {name: "直接种植", value: 33.3}
            ],
            legendData: ["嫁接", "扦插", "直接种植"],
            colors: ["rgb(157,122,86)", "rgb(157,122,86)", 'rgba(235,231,227,0.8)']
          }
        },
        {
          id: 43,
          name: '椒',
          background: jiao,
          tubiao: jiaoli,
          description: "桑柘是一种重要的经济林木，其叶可养蚕，木材可制器具。",
          productionData: {
            legendData: ["种子处理", "播种", "幼苗期", "生长期", "开花期", "结果期", "收获"],
            stages: [

              {name: "种植期", value: 10},
              {name: "播种期", value: 10},
              {name: "生长期", value: 40},
              {name: "开花期", value: 10},
              {name: "结果期", value: 50},
              {name: "收获期", value: 20}
            ]
          },
          chartData: {

            data: [
              {name: "嫁接", value: 33.3},
              {name: "扦插", value: 33.3},
              {name: "直接种植", value: 33.3}
            ],
            legendData: ["嫁接", "扦插", "直接种植"],
            colors: ['rgba(235,231,227,0.8)', "rgb(157,122,86)", "rgb(157,122,86)"]
          }
        },
        {
          id: 44,
          name: '茱萸',
          background: zhuyu,
          tubiao: zhuyuli,
          description: "桑柘是一种重要的经济林木，其叶可养蚕，木材可制器具。",
          productionData: {
            legendData: ["种子处理", "播种", "幼苗期", "生长期", "开花期", "结果期", "收获"],
            stages: [

              {name: "种植期", value: 20},
              {name: "播种期", value: 15},
              {name: "生长期", value: 60},
              {name: "开花期", value: 20},
              {name: "结果期", value: 90},
              {name: "收获期", value: 30}
            ]
          },
          chartData: {

            data: [
              {name: "嫁接", value: 33.3},
              {name: "扦插", value: 33.3},
              {name: "直接种植", value: 33.3}
            ],
            legendData: ["嫁接", "扦插", "直接种植"],
            colors: ['rgba(235,231,227,0.8)', "rgb(157,122,86)", 'rgba(235,231,227,0.8)']
          }
        },
        {
          id: 41,
          name: '石榴',
          background: shiliu,
          tubiao: shiliuli,
          description: "桑柘是一种重要的经济林木，其叶可养蚕，木材可制器具。",
          productionData: {
            legendData: ["种子处理", "播种", "幼苗期", "生长期", "开花期", "结果期", "收获"],
            stages: [

              {name: "种植期", value: 15},
              {name: "播种期", value: 10},
              {name: "生长期", value: 45},
              {name: "开花期", value: 15},
              {name: "结果期", value: 75},
              {name: "收获期", value: 25}
            ]
          },
          chartData: {

            data: [
              {name: "嫁接", value: 33.3},
              {name: "扦插", value: 33.3},
              {name: "直接种植", value: 33.3}
            ],
            legendData: ["嫁接", "扦插", "直接种植"],
            colors: ['rgba(235,231,227,0.8)', "rgb(157,122,86)", 'rgba(235,231,227,0.8)']
          }
        },

        // 您可以继续添加其他的 'linqins' 数据
      ]
    };
  },
  computed: {
    islinqinChapter() {
      return this.selectedlinqin !== null;
    },
    namePositionStyle() {
      if (this.selectedlinqin) {
        switch (this.selectedlinqin.id) {
          case 33:
            return {
              bottom: '11vh',
              right: '45vw',
            };
          case 34:
            return {
              bottom: '13vh',
              right: '36vw',
            };
          case 35:
            return {
              bottom: '12vh',
              right: '33vw',
            };
          case 36:
            return {
              bottom: '14vh',
              right: '36vw',
            };
          case 37:
            return {
              bottom: '12vh',
              right: '53vw',
            };
          case 38:
            return {
              bottom: '18vh',
              right: '47vw',
            };
          case 39:
            return {
              bottom: '9vh',
              right: '43vw',
            };
          case 40:
            return {
              bottom: '10vh',
              right: '47vw',
            };
          case 41:
            return {
              bottom: '12vh',
              right: '31vw',
            };
          case 42:
            return {
              bottom: '10vh',
              right: '50vw',
            };
          case 43:
            return {
              bottom: '10vh',
              right: '50vw',
            };
          case 44:
            return {
              top: '4vh',
              right: '32vw',
              writingMode: 'vertical-rl',  // 竖着排版
            };
          default:
            return {
              bottom: '8vh',
              right: '47vw',
            };
        }
      }
      return {};
    }
  },
  created() {
    const chapterId = parseInt(this.$route.params.id);
    console.log('Navigating to:', chapterId);
    if (chapterId) {
      this.selectedlinqin = this.linqins.find(linqin => linqin.id === chapterId);
      if (this.selectedlinqin && this.selectedlinqin.background) {
        this.backgroundImage = this.selectedlinqin.background;
      }
      console.log('Selected linqin:', this.selectedlinqin);
    } else {
      console.log('Invalid chapter ID');
    }
  },
  methods: {
    goToHome() {
      this.$router.push('/linqin-directory');
    },
    getMapData(linqinName) {
      switch (linqinName) {
        case '枣':
          return {
            "新疆省": 1,
            "河南省": 1,
            "河北省": 1,
            "山西省": 1,
            "山东省": 1,
            "陕西省": 1
          };
        case '桃柰':
          return {
            "山东省": 1,
            "河北省": 1,
            "陕西省": 1,
            "湖南省": 1,
            "四川省": 1,
            "湖北省": 1,
            "江西省": 1
          };
        case '李':
          return {
            "四川省": 1,
            "云南省": 1,
            "贵州省": 1,
            "陕西省": 1,
            "甘肃省": 1,
            "湖北省": 1
          };
        case '栗':
          return {
            "河北省": 1,
            "辽宁省": 1,
            "河南省": 1,
            "山西省": 1,
            "安徽省": 1,
            "福建省": 1
          };
        case '柰':
          return {
            "陕西省": 1,
            "山东省": 1,
            "山西省": 1,
            "甘肃省": 1,
            "河南省": 1
          };
        case '柿':
          return {
            "陕西省": 1,
            "湖南省": 1,
            "湖北省": 1,
            "四川省": 1,
            "山东省": 1,
            "浙江省": 1
          };
        case '石榴':
          return {
            "河南省": 1,
            "山东省": 1,
            "四川省": 1,
            "陕西省": 1,
            "安徽省": 1
          };
        case '椒':
          return {
            "陕西省": 1,
            "甘肃省": 1,
            "四川省": 1,
            "重庆省": 1
          };
        case '茱萸':
          return {
            "河南省": 1,
            "山西省": 1,
            "陕西省": 1,
            "湖北省": 1,
            "安徽省": 1
          };
        default:
          return {};
      }
    }
  }
};
</script>

<style scoped>
@font-face {
  font-family: '默陌老屋手迹';
  src: url('@/assets/font/默陌老屋手迹.TTF') format('truetype');
}

@font-face {
  font-family: '李旭科书法';
  src: url('@/assets/font/李旭科书法.TTF') format('truetype');
}


.linqin-name {
  position: fixed;
  z-index: 1000;
  align-items: center; /* 水平居中对齐 */
  text-align: center;
  margin-top: 18vh;
  font-family: '默陌老屋手迹', sans-serif;
  color: rgba(71, 8, 8, 0.8);
  font-size: 6em;
}
.map{
  position: fixed;
  top: 46vh;
  left: 9vw;
  font-size: 1.8vw;
  color: rgba(7, 7, 7, 0.8);
  /* 根据屏幕大小调整字体 */
  font-family: '李旭科书法', sans-serif;
  z-index: 1000;

}
.shengzhang{
  position: fixed;
  bottom: 10vh;
  left: 15vw;
  font-size: 1.8vw;
  color: rgba(7, 7, 7, 0.8);
  /* 根据屏幕大小调整字体 */
  font-family: '李旭科书法', sans-serif;
  z-index: 1000;

}
.zhongzhi{
  position: fixed;
  top: 18vh;
  right: 6vw;
  font-size: 1.8vw;
  color: rgba(7, 7, 7, 0.8);
  font-family: '李旭科书法', sans-serif;
  writing-mode: vertical-lr;
  z-index: 1000;
  white-space: nowrap;

}
.page-container {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  margin: 0;
  padding: 0;
  overflow: hidden;
}

.chapter-detail {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  background-size: 100% 100%; /* 背景图像完全拉伸 */
  background-position: center;
  background-repeat: no-repeat;
  position: relative;
  background-color: rgba(255, 255, 255, 0.1);
}


.linqin-chapter {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  height: 100%;
  position: relative;
  width: 100%;
}

.left-section {
  width: 50vw;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
  margin-top: 10vh;
  margin-left: -5vh;
}

.right-section {
  width: 50vw;

  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
  margin-top: 10vh;
}

.map-container {
  width: 80vw; /* 更宽的地图 */
  height: 40vh; /* 更高的地图 */
}


.pie-chart-container {
  position: fixed;
  bottom: 15vh;
  left: 5vw;
  width: 30vw;
  height: 30vh;
}

.chart-container {
  margin-left: 5vw;
}

.back-to-home-button {
  position: fixed;
  top: 20px;
  right: 100px;
  background-color: rgba(67, 9, 9, 0.5);
  color: rgba(255, 255, 255, 0.8);
  padding: 1vh 2vh;
  border: none;
  border-radius: 35%;
  cursor: pointer;
  font-size: 1.4em;
  font-family: 'ziti', sans-serif;
  z-index: 1000;
  transition: background-color 0.3s ease, box-shadow 0.3s ease;
}

.xiaotubiao {
  position: relative; /* 确保里面的元素定位正常 */
}

.image-container {
  width: 22vw;
  height: 36vh;
  background-image: url('@/assets/图标边框.png'); /* 设置背景图片 */
  background-size: cover; /* 让图片覆盖整个容器 */
  background-position: center; /* 确保背景图片居中 */
  display: flex;
  margin-top: 3vh;
  border-radius: 10vh;
  justify-content: center;
  align-items: center;
  margin-left: 6vw;
}

.image-container img {
  max-width: 70%;  /* 控制图片最大宽度 */
  max-height: 70%; /* 控制图片最大高度 */
  object-fit: contain; /* 确保图片不会变形 */
  opacity: 0.75;
}
.back-to-home-button:hover {
  background-color: rgba(67, 9, 9, 0.8);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}
</style>




