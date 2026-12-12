<template>
  <div class="page-container">
    <button @click="goToHome" class="back-to-home-button">
      返回目录
    </button>
    <div class="map">规模分布图</div>
    <div class="shengzhang">生长周期图</div>
    <div class="zhongzhi">种植方式图</div>
    <div class="linqinyou-name" :style="namePositionStyle">
      {{ selectedlinqin ? selectedlinqin.name : '加载中...' }}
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
        <div class="right-section">
          <GoldenPie
            chart-id="golden-pie-chart"
            :width="'20vw'"
            :height="'20vw'"
            :chart-data="selectedlinqin.chartData"
          />
          <div class="xiaotubiao">
            <div class="image-container">
              <img :src="selectedlinqin.tubiao" alt="tubiao1" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import EChartsMap from '@/components/Map2.vue';
import PieChart from '@/components/Pie1.vue'; // 引入 PieChart 组件
import GoldenPie from '@/components/GoldenPie.vue'; // 引入 GoldenPie 组件
// 导入图片
import backgroundImg from '@/assets/background.jpg';
import mugua from'@/assets/林檎/木瓜.jpg';
import muguali from'@/assets/林檎-小图标/木瓜.png';
import Li from'@/assets/林檎/梨.jpg';
import Lili from'@/assets/林檎-小图标/梨.png';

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
      linqins: [
        {
          id: 42,
          name: '木瓜',
          background: mugua,
          tubiao: muguali,
          description: "桑柘是一种重要的经济林木，其叶可养蚕，木材可制器具。",
          productionData: {
            legendData: ["种植期", "播种期",  "生长期", "开花期", "结果期", "收获期"],
            stages: [
              { name: "种植期", value: 15 },
              { name: "播种期", value: 10 },
              { name: "生长期", value: 45 },
              { name: "开花期", value: 15 },
              { name: "结果期", value: 60 },
              { name: "收获期", value: 20 }
            ]
          },
          chartData: {
            title: "木瓜种植方式",
            data: [
              { name: "嫁接", value: 33.3 },
              { name: "扦插", value: 33.3 },
              { name: "直接种植", value: 33.3 }
            ],
            legendData: ["嫁接", "扦插", "直接种植"],
            colors: ["rgba(235,231,227,0.8)", "rgb(157,122,86)", "rgb(157,122,86)"] // 添加颜色数组
          }
        },
        {
          id: 37,
          name: '梨',
          background: Li,
          tubiao: Lili,
          description: "桑柘是一种重要的经济林木，其叶可养蚕，木材可制器具。",
          productionData: {
            legendData: ["种植期", "播种期",  "生长期", "开花期", "结果期", "收获期"],
            stages: [
              { name: "种植期", value: 15 },
              { name: "播种期", value: 10 },
              { name: "生长期", value: 45 },
              { name: "开花期", value: 15 },
              { name: "结果期", value: 75 },
              { name: "收获期", value: 20 }
            ]
          },
          chartData: {
            title: "梨种植方式",
            data: [
              { name: "嫁接", value: 33.3 },
              { name: "扦插", value: 33.3 },
              { name: "直接种植", value: 33.3 }
            ],
            legendData: ["嫁接", "扦插", "直接种植"],
            colors: ["rgb(157,122,86)", "rgba(235,231,227,0.8)", "rgba(235,231,227,0.8)"] // 添加颜色数组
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
          case 42:
            return {
              top: '-6vh',
              right: '2vw'
            };
          case 37:
            return {
              bottom: '30vh',
              left: '60vw'
            };
          default:
            return {
              top: '14vh',
              right: '5vw'
            };
        }
      }
      return {};
    }
  },
  created() {
    const chapterId = parseInt(this.$route.params.id, 10);
    console.log('Navigating to:', chapterId);
    if (!isNaN(chapterId)) {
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
        case '木瓜':
          return {
            "海南省": 1,
            "广东省": 1,
            "广西省": 1,
            "云南省": 1
          };
        case '梨':
          return {
            "河北省": 1,
            "山东省": 1,
            "辽宁省": 1,
            "陕西省": 1,
            "新疆省": 1,
            "四川省": 1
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
.linqinyou-name {
  position: fixed;
  z-index: 1000;
  align-items: center; /* 水平居中对齐 */
  text-align: center;
  margin-top: 18vh;
  color: rgba(71, 8, 8, 0.8);
  font-family: '默陌老屋手迹', sans-serif;
  font-size: 6em;
  writing-mode: vertical-rl; /* 竖排文本 */
}
.map{
  position: fixed;
  top: 23vh;
  left: 29vw;
  font-size: 1.8vw;
  color: rgba(7, 7, 7, 0.8);
  /* 根据屏幕大小调整字体 */
  font-family: '李旭科书法', sans-serif;
  writing-mode: vertical-lr;
  z-index: 1000;
  white-space: nowrap;

}
.shengzhang{
  position: fixed;
  bottom: 20vh;
  left: 27vw;
  font-size: 1.8vw;
  color: rgba(7, 7, 7, 0.8);
  /* 根据屏幕大小调整字体 */
  font-family: '李旭科书法', sans-serif;
  writing-mode: vertical-lr;
  z-index: 1000;
  white-space: nowrap;

}
.zhongzhi{
  position: fixed;
  top: 23vh;
  left: 53vw;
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
  margin-left: -14vh;
}

.right-section {
  width: 50vw;
  position: fixed;
  left: 15vw;
  margin-right: 40vw;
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

/* PieChart的容器样式 */
.pie-chart-container {
  position: fixed;
  bottom: 15vh; /* 调整距离底部的距离 */
  left: 0vw;  /* 调整距离左边的距离 */
  width: 30vw;
  height: 30vh;
}

.chart-container {
  margin-left: 3vw;
  margin-top: 3vh;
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
  height: 32vh;
  background-image: url('@/assets/图标边框.png'); /* 设置背景图片 */
  background-size: cover; /* 让图片覆盖整个容器 */
  background-position: center; /* 确保背景图片居中 */
  display: flex;
  margin-top: 5vh;
  border-radius: 10vh;
  justify-content: center;
  align-items: center;
  margin-left: 5vw;
}

.image-container img {
  max-width: 60%;  /* 控制图片最大宽度 */
  max-height: 60%; /* 控制图片最大高度 */
  object-fit: contain; /* 确保图片不会变形 */
  opacity: 0.75;
}
.back-to-home-button:hover {
  background-color: rgba(67, 9, 9, 0.8);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}
</style>




