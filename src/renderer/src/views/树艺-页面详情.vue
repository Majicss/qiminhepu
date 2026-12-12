<template>
  <div class="page-container">
    <button @click="goToHome" class="back-to-home-button">
      返回目录
    </button>
    <div class="map">规模分布图</div>
    <div class="shengzhang">生长周期图</div>
    <div class="shuyi-name" :style="namePositionStyle">
      {{ selectedshuyi.name }}
    </div>
    <div class="chapter-detail" :style="{ backgroundImage: `url(${backgroundImage})` }">
      <div v-if="isshuyiChapter" class="shuyi-chapter">
        <!-- 左边部分 -->
        <div class="left-section">
          <div class="chart-container">
            <PieChart
              chart-id="pie-chart"
              :width="'100vh'"
              :height="'800vh'"
              :map-data="selectedshuyi.productionData"
            />
          </div>
          <div class="description left-description" :style="leftDescriptionStyle">
            <h2 class="biaoti">基本信息</h2>
            <p><span style="color: rgba(67,9,9,0.8); font-family: '默陌老屋手迹', sans-serif;"><strong>高度：</strong></span>{{ selectedshuyi.height }}</p>
            <p><span style="color: rgba(67,9,9,0.8); font-family: '默陌老屋手迹', sans-serif;"><strong>寿命：</strong></span>{{ selectedshuyi.lifespan }}</p>
            <p><span style="color: rgba(67,9,9,0.8); font-family: '默陌老屋手迹', sans-serif;"><strong>郁闭度：</strong></span>{{ selectedshuyi.closureDegree }}</p>
            <p><span style="color: rgba(67,9,9,0.8); font-family: '默陌老屋手迹', sans-serif;"><strong>花期：</strong></span>{{ selectedshuyi.floweringPeriod }}</p>
          </div>
        </div>
        <!-- 中间部分 -->
        <div class="middle-section">
        </div>
        <!-- 右边部分 -->
        <div class="right-section">
          <div class="map-container">
            <EChartsMap :map-data="getMapData(selectedshuyi.name)" />
          </div>
          <div class="description right-description">
            <h2 class="biaoti">用途</h2>
            <p v-html="formattedUsage"></p>
          </div>
        </div>
      </div>
      <div v-else>
        <p>未找到对应的树艺信息。</p>
      </div>
    </div>
  </div>
</template>

<script>
import EChartsMap from '@/components/Map1.vue'; // 确保组件名称和导入路径一致
import PieChart from '@/components/PieChart.vue'; // 引入 RoseChart 组件
// 导入默认背景图片
import backgroundImg from '@/assets/background.jpg';
import tree1Img from '@/assets/树艺/树1.jpg';
import shu2 from '@/assets/树艺/树2.jpg';
import tangshu from '@/assets/树艺/棠树.jpg';
import shu3 from '@/assets/树艺/树3.jpg';
import zhizi from '@/assets/树艺/栀子.jpg';
import liu from '@/assets/树艺/柳树.jpg';
import zicao from '@/assets/树艺/紫草.jpg';
import lan from '@/assets/树艺/蓝.jpg';
import zhuzi from '@/assets/树艺/竹子.jpg';
export default {
  components: {
    EChartsMap,
    PieChart,
  },
  data() {
    return {
      selectedshuyi: null,
      backgroundImage: backgroundImg, // 默认背景图片
      shuyis: [
        {
          id: 45,
          name: '桑柘',
          background: tree1Img, // 使用 require 动态导入图片
          height: "桑树与柘树一般高3–10米，枝干较粗短。",
          lifespan: "可活几十年至上百年，常用于长年养蚕。",
          closureDegree: "枝叶繁密，郁闭度中等偏高，适合成排栽种。",
          floweringPeriod: "春季3–5月，花小不显眼，多为风媒花。",
          usage:
            "桑叶是养蚕的主要饲料；\n" +
            "\n" +
            "桑果可食用、酿酒；\n" +
            "\n" +
            "木材可用于制作家具、器具；\n" +
            "\n" +
            "皮可造纸或入药。",
          productionData: {
            legendData: ["幼苗期", "生长期", "产出期", "更新期", ],
            stages: [
              {name: "幼苗期", value: 0.25},
              {name: "生长期", value: 3},
              {name: "产出期", value: 15},
              {name: "更新期", value: 5},
            ]
          },
        },
        {
          id: 46,
          name: '榆杨',
          background: shu3, // 使用 require 动态导入图片
          height: "榆树高15–20米，杨树生长迅速，可达30米以上。",
          lifespan: "榆树可达百年以上，杨树较短命，一般30–50年。",
          closureDegree: "榆树冠较宽密，杨树直干高大但枝叶较稀，郁闭度中等。",
          floweringPeriod: "早春2–4月，先花后叶，杨树的花为无花瓣的絮状花序。",
          usage:
            "榆树木材耐用，可作家具、建筑用材；\n" +
            "\n" +
            "榆钱（嫩果）可食；\n" +
            "\n" +
            "杨树生长快，广泛用于速生林和造纸；\n" +
            "\n" +
            "杨木常作板材、包装箱材料。",
          productionData: {
            legendData: ["幼苗期", "生长期", "产出期", "更新期",],
            stages: [
              {name: "幼苗期", value: 1},
              {name: "生长期", value: 5},
              {name: "产出期", value: 20},
              {name: "更新期", value: 10},
            ]
          },
        },
        {
          id: 48,
          name: '楮树',
          background: tree1Img, // 使用 require 动态导入图片
          height: "乔木，可达10–15米。",
          lifespan: "一般30–60年，生长快，用途广。",
          closureDegree: "枝叶繁茂，树冠宽阔，郁闭度中等偏高。",
          floweringPeriod: "春末4–5月，花小不显眼，有乳汁。",
          usage:
            "皮可造楮皮纸，是传统造纸原料；\n" +
            "\n" +
            "果实可食，富含糖分；\n" +
            "\n" +
            "木材轻软，可作农具、器具；\n" +
            "\n" +
            "叶可作饲料。",
          productionData: {
            legendData: ["幼苗期", "生长期", "产出期", "更新期",],
            stages: [
              {name: "幼苗期", value: 0.25},
              {name: "生长期", value: 2},
              {name: "产出期", value: 10},
              {name: "更新期", value: 5},
            ]
          },
        },
        {
          id: 47,
          name: '棠树',
          background:tangshu, // 使用 require 动态导入图片
          height: "多为中小乔木，高2–8米。",
          lifespan: "多在30–50年之间，管理良好可更久。",
          closureDegree: "树冠舒展，枝叶较密，郁闭度中等。",
          floweringPeriod: "春季3–5月，花色艳丽，是重要观赏树种。",
          usage:
            "花美丽，常作庭园观赏树；\n" +
            "\n" +
            "果实可食或酿酒；\n" +
            "\n" +
            "树皮、果可药用；\n" +
            "\n" +
            "木材可雕刻。",
          productionData: {
            legendData: ["幼苗期", "生长期", "产出期", "更新期",],
            stages: [
              {name: "幼苗期", value: 1},
              {name: "生长期", value: 3},
              {name: "产出期", value: 10},
              {name: "更新期", value: 5},
            ]
          },
        },
        {
          id: 49,
          name: '漆树',
          background: shu2, // 使用 require 动态导入图片
          height: "高5–15米，树干挺拔。",
          lifespan: "可达40–80年，人工管理下可持续采漆数十年。",
          closureDegree: "枝叶浓密，郁闭度较高，常用于坡地林栽。",
          floweringPeriod: "夏初5–6月，花为圆锥花序，雌雄异株。",
          usage:
            "分泌生漆，是中国传统漆器的主要原料；\n" +
            "\n" +
            "木材坚韧耐腐；\n" +
            "\n" +
            "树皮和漆可药用；\n" +
            "\n" +
            "果实可榨油或作工业原料。",
          productionData: {
            legendData: ["幼苗期", "生长期", "产出期", "更新期",],
            stages: [
              {name: "幼苗期", value: 0.5},
              {name: "生长期", value: 5},
              {name: "产出期", value: 15},
              {name: "更新期", value: 10},
            ]
          },
        },
        {
          id: 50,
          name: '槐柳',
          background: liu, // 使用 require 动态导入图片
          height: "槐树10–20米，柳树高达15–25米。",
          lifespan: "槐树可活上百年，柳树多为30–50年，部分可达百年。",
          closureDegree: "槐树树冠浓密、椭圆形，柳树枝条柔垂，郁闭度中等。",
          floweringPeriod: "槐树5–6月开白花，有香气；柳树2–4月开花，细长无瓣。",
          usage:
            "槐花入药，可清热凉血；\n" +
            "\n" +
            "槐树木材坚硬耐用；\n" +
            "\n" +
            "柳树枝条柔韧，可编制器具；\n" +
            "\n" +
            "柳絮为种子，具观赏性。",
          productionData: {
            legendData: ["幼苗期", "生长期", "产出期", "更新期",],
            stages: [
              {name: "幼苗期", value: 1},
              {name: "生长期", value: 4},
              {name: "产出期", value: 15},
              {name: "更新期", value: 8},
            ]
          },
        },
        {
          id: 51,
          name: '竹子',
          background: zhuzi, // 使用 require 动态导入图片
          height: "依品种不同，高度从3米到15米以上不等。",
          lifespan: "母丛多年生，但个体竹竿寿命一般3–5年，部分品种开花后即枯死。",
          closureDegree: "极高，成片竹林密集遮光，可达完全郁闭。",
          floweringPeriod: "多为数十年一开花，周期性开花，种类差异大。",
          usage:
            "茎杆作建材、家具、乐器等；\n" +
            "\n" +
            "嫩笋可食用；\n" +
            "\n" +
            "可用于造纸和园林绿化；\n" +
            "\n" +
            "根系固土，防风固坡。",
          productionData: {
            legendData: ["幼苗期", "生长期", "产出期", "更新期",],
            stages: [
              {name: "幼苗期", value: 1},
              {name: "生长期", value: 2},
              {name: "产出期", value: 15},
              {name: "更新期", value: 60},
            ]
          },
        },
        {
          id: 52,
          name: '栀子',
          background: zhizi, // 使用 require 动态导入图片
          height: "灌木状，高度1–3米。",
          lifespan: "10–30年左右，易栽培，常用于园艺。",
          closureDegree: "枝繁叶茂，郁闭度中等，适合作绿篱。",
          floweringPeriod: "5–6月，花白而香，单瓣或重瓣。",
          usage:
            "花香浓郁，可观赏或提取香精；\n" +
            "\n" +
            "果实为中药“栀子”，清热泻火；\n" +
            "\n" +
            "可作染料（黄色）；\n" +
            "\n" +
            "适合做绿篱或盆栽。",
          productionData: {
            legendData: ["幼苗期", "生长期", "产出期", "更新期",],
            stages: [
              {name: "幼苗期", value: 0.15},
              {name: "生长期", value: 1},
              {name: "产出期", value: 15},
              {name: "更新期", value: 5},
            ]
          },
        },
        {
          id: 53,
          name: '蓝',
          background: lan, // 使用 require 动态导入图片
          height: "多为草本，高0.5–1.5米。",
          lifespan: "大多为一年生或二年生草本，部分为多年生。",
          closureDegree: "种植密度高时郁闭度中等，一般分布较稀。",
          floweringPeriod: "夏秋之间6–9月，花小而淡色。",
          usage:
            "叶提取天然蓝靛染料；" +
            "\n" +
            "一些种类叶、根入药（抗菌消炎）；" +
            "\n" +
            "可作绿色肥料或轮作作物；" +
            "\n" +
            "染布、染线广泛使用。",
          productionData: {
            legendData: ["幼苗期", "生长期", "产出期", "更新期",],
            stages: [
              {name: "幼苗期", value: 15},
              {name: "生长期", value: 45},
              {name: "产出期", value: 30},
              {name: "更新期", value: 0},
            ]
          },
        },
        {
          id: 54,
          name: '紫草',
          background: zicao, // 使用 require 动态导入图片
          height: "多年生草本，植株高约30–80厘米。",
          lifespan: "多年生，地下根系可持续多年生长。",
          closureDegree: "低，株形松散，不易形成浓密覆盖。",
          floweringPeriod: "春末至夏初4–6月，花小，蓝紫色。",
          usage:
            "根部入药，清热解毒、活血消肿；\n" +
            "\n" +
            "可提取紫色天然染料；\n" +
            "\n" +
            "用于中药护肤品和膏药制作；\n" +
            "\n" +
            "适合栽种于药用植物园。",
          productionData: {
            legendData: ["幼苗期", "生长期", "产出期", "更新期",],
            stages: [
              {name: "幼苗期", value: 0.16},
              {name: "生长期", value: 2},
              {name: "产出期", value: 5},
              {name: "更新期", value: 2},
            ]
          },
        },
        // 可以添加更多树艺数据
      ]
    };
  },
  computed: {
    isshuyiChapter() {
      return this.selectedshuyi !== null;
    },
    formattedUsage() {
      return this.selectedshuyi.usage.replace(/\n/g, '<br>');
    },
    namePositionStyle() {
      if (this.selectedshuyi) {
        switch (this.selectedshuyi.id) {
          case 45:
            return {
              top: '15vh',
              right: '45vw',
              fontFamily: "'默陌老屋手迹', sans-serif",
              color: "rgba(71, 8, 8, 0.8)",
              fontSize: "6em",
            };
          case 46:
            return {
              top: '15vh',
              right: '45vw',
              fontFamily: "'默陌老屋手迹', sans-serif",
              color: "rgba(71, 8, 8, 0.8)",
              fontSize: "5.5em",
            };
          case 47:
            return {
              bottom: '12vh',
              right: '28vw',
              fontFamily: "'默陌老屋手迹', sans-serif",
              color: "rgba(71, 8, 8, 0.8)",
              fontSize: "6em",
              writingMode: 'vertical-rl', // 设置文本竖直方向排列，从右到左
            };
          case 48:
            return {
              top: '15vh',
              right: '45vw',
              fontFamily: "'默陌老屋手迹', sans-serif",
              color: "rgba(71, 8, 8, 0.8)",
              fontSize: "5.5em",
            };
          case 50:
            return {
              bottom: '12vh',
              right: '33vw',
              fontFamily: "'默陌老屋手迹', sans-serif",
              color: "rgba(71, 8, 8, 0.8)",
              fontSize: "5.5em",
            };
          case 51:
            return {
              bottom: '12vh',
              right:'31vw',
              fontFamily: "'默陌老屋手迹', sans-serif",
              color: "rgba(71, 8, 8, 0.8)",
              fontSize: "6em",
              writingMode: 'vertical-rl', // 设置文本竖直方向排列，从右到左
            };
          case 52:
            return {
              top: '12vh',
              right: '48vw',
              fontFamily: "'默陌老屋手迹', sans-serif",
              color: "rgba(71, 8, 8, 0.8)",
              fontSize: "6em",

            };   case 49:
            return {
              top: '10vh',
              right: '48vw',
              fontFamily: "'默陌老屋手迹', sans-serif",
              color: "rgba(71, 8, 8, 0.8)",
              fontSize: "6em",

            };
          case 54:
            return {
              top: '12vh',
              right: '40vw',
              fontFamily: "'默陌老屋手迹', sans-serif",
              color: "rgba(71, 8, 8, 0.8)",
              fontSize: "6em",
              writingMode: 'vertical-rl',
            };// 可以继续添加其他树艺的 id 和对应的位置样式
          default:
            return {
              top: '15vh',
              right: '47vw',
              fontFamily: "'默陌老屋手迹', sans-serif",
              color: "rgba(71, 8, 8, 0.8)",
              fontSize: "6em"
            };
        }
      }
      return {};
    },
    leftDescriptionStyle() {
      if (this.selectedshuyi) {
        switch (this.selectedshuyi.id) {

          case 47:
            return {
              position: 'fixed',
              left: '7vw',
              width: '17vw',
              bottom: '11vh',
              maxHeight: '38vh',
              overflowY: 'auto',
              fontFamily: "'默陌老屋手迹', sans-serif",
              fontSize: "0.95"
            };
          case 46:
            return {
              position: 'fixed',
              left: '7vw',
              width: '17vw',
              bottom: '11vh',
              maxHeight: '38vh',
              overflowY: 'auto',
              fontFamily: "'默陌老屋手迹', sans-serif",
              fontSize: "0.95"
            };
          case 49:
            return {
              position: 'fixed',
              left: '5vw',
              width: '15vw',
              bottom: '11vh',
              maxHeight: '38vh',
              overflowY: 'auto',
              fontFamily: "'默陌老屋手迹', sans-serif",
              fontSize: "0.95"
            };
          case 51:
            return {
              position: 'absolute',
              bottom: '11vh',
              left: '3vw',
              width: '17vw',
              maxHeight: '38vh',
              overflowY: 'auto',
              fontFamily: "'默陌老屋手迹', sans-serif",
              fontSize: "0.95"
            };
          // 可以继续添加其他树艺的 id 和对应的位置样式
          default:
            return {
              position: 'fixed',
              left: '7vw',
              width: '17vw',
              bottom: '11vh',
              maxHeight: '38vh',
              overflowY: 'auto',
              fontFamily: "'默陌老屋手迹', sans-serif",
              fontSize: "0.95"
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
      this.selectedshuyi = this.shuyis.find(shuyi => shuyi.id === chapterId);
      if (this.selectedshuyi && this.selectedshuyi.background) {
        this.backgroundImage = this.selectedshuyi.background;
      } else {
        console.warn('Selected shuyi does not have a background image');
      }
      console.log('Selected shuyi:', this.selectedshuyi);
    } else {
      console.error('Invalid chapter ID');
    }
  },
  methods: {
    goToHome() {
      this.$router.push('/shuyi');
    },
    getMapData(shuyiName) {
      switch (shuyiName) {
        case '桑柘':
          return {
            "江苏省": 1,
            "浙江省": 1,
            "四川省": 1,
            "湖南省": 1,
            "广东省": 1,
            "广西省": 1,
            "云南省": 1,
            "安徽省": 1,
            "湖北省": 1,
            "陕西省": 1
          };
        case '榆杨':
          return {
            "黑龙江省": 1,
            "吉林省": 1,
            "辽宁省": 1,
            "河北省": 1,
            "山东省": 1,
            "内蒙古自治区": 1,
            "山西省": 1,
            "江苏省": 1,
            "河南省": 1,
            "安徽省": 1,
            "湖北省": 1
          };
        case '棠树':
          return {
            "陕西省": 1,
            "山东省": 1,
            "河南省": 1,
            "江苏省": 1,
            "云南省": 1
          };
        case '楮树':
          return {
            "云南省": 1,
            "贵州省": 1,
            "广西省": 1,
            "湖南省": 1,
            "四川省": 1,
            "江西省": 1
          };
        case '漆树':
          return {
            "贵州省": 1,
            "湖北省": 1,
            "湖南省": 1,
            "江西省": 1,
            "四川省": 1,
            "陕西省": 1
          };
        case '槐柳':
          return {
            "河南省": 1,
            "河北省": 1,
            "山东省": 1,
            "陕西省": 1,
            "山西省": 1,
            "江苏省": 1,
            "四川省": 1,
            "云南省": 1
          };
        case '竹子':
          return {
            "四川省": 1,
            "湖南省": 1,
            "江西省": 1,
            "浙江省": 1,
            "福建省": 1,
            "广东省": 1,
            "广西省": 1
          };
        case '栀子':
          return {
            "湖南省": 1,
            "江西省": 1,
            "广西省": 1,
            "广东省": 1,
            "福建省": 1,
            "四川省": 1
          };
        case '蓝':
          return {
            "江西省": 1,
            "湖南省": 1,
            "湖北省": 1,
            "浙江省": 1,
            "贵州省": 1
          };
        case '紫草':
          return {
            "甘肃省": 1,
            "宁夏省": 1,
            "青海省": 1,
            "内蒙古自治区": 1,
            "新疆维吾尔自治区": 1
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

@font-face {
  font-family: 'SimSun';
  src: url('@/assets/font/simsun.ttf') format('truetype');
}
.map{
  position: fixed;
  top: 25vh;
  right: 10vw;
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
  top: 25vh;
  left: 6vw;
  font-size: 1.8vw;
  color: rgba(7, 7, 7, 0.8);
  /* 根据屏幕大小调整字体 */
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
  justify-content: space-between;
  align-items: stretch;
  width: 100%;
  height: 100%;
  background-size: 100% 100%;
  background-position: center;
  background-repeat: no-repeat;
  position: relative;
  background-color: rgba(255, 255, 255, 0.1);
}

.shuyi-chapter {
  display: flex;
  justify-content: space-between;
  align-items: stretch;
  height: 100%;
  position: relative;
  width: 100%;
}

.left-section {
  width: 40vw;
  margin-top: 10vh;
  margin-bottom: 2vh;
  border-radius: 2vw;
  display: flex;
  flex-direction: column;
}

.map-container {
  width: 100vh; /* 调整宽度 */
  height: 800vh; /* 调整高度 */
}

.description {
  margin-top: 2vh;
  padding: 1vw;
  font-size: 0.9em;
  background-color: rgba(235, 231, 227, 0.6);
  border-radius: 1vw;
  text-align: left;
  font-family: '默陌老屋手迹', sans-serif; /* 设置字体为 SimSun */
}

.biaoti {
  text-align: center;
}

.right-description {
  position: fixed;
  right: 6.5vw;
  width: 18vw;
  height: 14vw;
  bottom: 13vh;
  max-height: 40vh; /* 设置最大高度 */
}

.middle-section {
  width: 20vw;
  display: flex;
  flex-direction: column;
  justify-content: flex-start; /* 将内容顶部对齐 */
  align-items: center; /* 水平居中对齐 */
  text-align: center;
  margin-top: 18vh;
  color: #8B4513;
  font-family: '李旭科书法', sans-serif;
  font-size: 2.2em;
}

.right-section {
  width: 40vw;
  margin-top: 10vh;
  border-radius: 2vw;
  display: flex;
  flex-direction: column;
  position: relative; /* 确保子元素可以相对此元素定位 */
}

.chart-container {
  width: 100%;
  height: 65%;
}

.back-to-home-button {
  position: fixed;
  top: 2vh;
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
  /* 确保按钮在最上层 */
  transition: background-color 0.3s ease, box-shadow 0.3s ease; /* 添加过渡效果 */
}

.back-to-home-button:hover {
  background-color: rgba(67, 9, 9, 0.8); /* 改变背景颜色 */
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2); /* 添加阴影效果 */
}

.shuyi-name {
  position: fixed;
  z-index: 1000;
  align-items: center; /* 水平居中对齐 */
  text-align: center;
}
</style>




