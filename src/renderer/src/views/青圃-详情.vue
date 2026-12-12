<template>
  <div class="page-container">
    <button @click="goToHome" class="back-to-home-button">
      返回目录
    </button>
    <div class="map">规模分布图</div>
    <div class="zhonglei">主要种类图</div>
    <div class="yongtu">用途比例图</div>
    <div class="xuqiu">生长需求图</div>
      <div class="background-blur"></div>
      <div v-if="isQingpuChapter" class="qingpu-chapter">
        <div class="left-section">
          <div class="map-container">
            <EChartsMap :map-data="getMapData(selectedQingpu.name)" />
          </div>
          <div class="xiaotubiao">
            <img :src="selectedQingpu.tubiao" alt="tubiao" />
          </div>
        </div>
        <div class="middle-section">
          <div class="photo-container">

              <img :src="selectedQingpu.photo" alt="Qingpu Photo" />
              <div class="qingpu-name">
                {{ selectedQingpu.name }}
              </div>
              <div class="qingpu-description" v-html="formattedDescription"></div>

          </div>
        </div>
        <div class="right-section">
          <div class="rose-chart-container">
            <RoseChart
              chart-id="rose-chart"
              :width="'40vw'"
              :height="'40vh'"
              :chartData="{
                series: [
                  {
                    name: '作物各用途占比',
                    type: 'pie',
                    radius: '55%',
                    data: selectedQingpu.RoseChartData,
                    emphasis: {
                      itemStyle: {
                        shadowBlur: 10,
                        shadowOffsetX: 0,
                        shadowColor: 'rgba(0, 0, 0, 0.5)'
                      }
                    }
                  }
                ],
                title: '作物各用途占比饼图'
              }"
            />
          </div>
          <div class="bubble-chart-container">
            <BubbleChart
              chart-id="bubble-chart"
              :bubble-data="selectedQingpu.BubbleChartData"
            />
          </div>
        </div>
      </div>
      <div v-else>
        <p>未找到对应的青圃信息。</p>
      </div>

  </div>
</template>

<script>
import EChartsMap from '@/components/Map4.vue';
import RoseChart from '@/components/RoseChart.vue';
import BubbleChart from '@/components/BubbleChart.vue'; // 引入 BubbleChart 组件
import longkuiImg from '@/assets/青圃/龙葵.png';
import jiecaili from '@/assets/青圃-小图标/芥菜.png';
import jiuli from '@/assets/青圃-小图标/薤.png';
import kuili from '@/assets/青圃-小图标/葵.png';
import jiecaiImg from '@/assets/青圃/芥菜.png';
import jiuImg from '@/assets/青圃/薤.png';
import wuqingli from '@/assets/青圃-小图标/芫荽.png';
import wuqingImg from '@/assets/青圃/芜菁.png';
import suanli from '@/assets/青圃-小图标/蒜.png';
import suanImg from '@/assets/青圃/蒜.png';
import congli from '@/assets/青圃-小图标/葱.png';
import congImg from '@/assets/青圃/葱.png';
import jiucaili from '@/assets/青圃-小图标/韭.png';
import jiucaiImg from '@/assets/青圃/韭.png';
import yuanli from '@/assets/青圃-小图标/芜菁.png';
import yuanImg from '@/assets/青圃/芫荽.png';
import lanxiangli from '@/assets/青圃-小图标/兰香.png';
import lanxiangImg from '@/assets/青圃/兰香.png';
import renliaoli from '@/assets/青圃-小图标/荏蓼.png';
import renliaoImg from '@/assets/青圃/荏蓼.png';
import jiangli from '@/assets/青圃-小图标/姜.png';
import jiangImg from '@/assets/青圃/姜.png';
import xiangheli from '@/assets/青圃-小图标/蘘荷.png';
import xiangheImg from '@/assets/青圃/襄荷.png';
import musuli from '@/assets/青圃-小图标/苜蓿.png';
import musuImg from '@/assets/青圃/苜蓿.png';



export default {
  components: {
    EChartsMap,
    RoseChart,
    BubbleChart, // 注册 BubbleChart 组件
  },
  data() {
    return {
      selectedQingpu: null,
      qingpus: [
        {
          id: 1,
          name: '龙葵',
          description: [
            { source: '《广雅》曰', content: '蘬，丘葵也。' },
            { source: '《广志》曰', content: '胡葵，其花紫赤。' },
            { source: '《博物志》曰', content: '人食落葵，为狗所啮，作疮则不差，或至死。' },
          ],
          photo: longkuiImg,
          tubiao: kuili,
          RoseChartData: [
            {
              name: '食用',
              value: 90,
            },
            {
              name: '饲料',
              value: 55,
            },
            {
              name: '药用',
              value: 40,
            },

            {
              name: '其他',
              value: 35,
            },
          ],
          BubbleChartData: [
            [40, 40, 150, "秋葵"],
            [16, 20, 100, "冬葵"],
            [38, 10, 50, "落葵"],
            [30, 30, 130, "胡葵"],
            [60, 30, 130, "鸭脚葵"]

          ]
        },
        {
          id: 2,
          name: '芜青',
          description: [
            { source: '《尔雅》曰', content: '葑苁。”注：“江东呼为芜菁，或为菘' },
            { source: '《字林》曰', content: '芜菁苗也，乃齐鲁云。' },
            { source: '《广志》曰', content: '芜菁，有紫花者，白花者' },
          ],
          photo: wuqingImg,
          tubiao: wuqingli,
          RoseChartData: [
            {
              name: '食用',
              value: 80,
            },
            {
              name: '药用',
              value: 35,
            },
            {
              name: '腌制',
              value: 50,
            },

            {
              name: '蒸晒干储',
              value: 50,
            },
            {
              name: '榨油',
              value: 35,
            },
          ],
          BubbleChartData: [
            [40, 40, 150, "芜青"],
            [16, 20, 100, "菘菜"],
            [38, 10, 50, "芦菔"],


          ]
        },
        {
          id: 3,
          name: '蒜',
          description: [
            { source: '《说文》曰', content: '蒜，荤菜也。' },
            { source: '《广志》曰', content: '蒜有胡蒜、小蒜。黄蒜，长苗无科，出哀牢  。' },
            { source: '《博物志》曰', content: '张骞使西域，得大蒜、胡荽。' },
            { source: '潘尼曰', content: '西域之蒜。” \n' +
                '朝歌大蒜甚辛  。一名葫，南人尚有“齐葫”之言。又有胡蒜、泽蒜也。' },
          ],
          photo: suanImg,
          tubiao: suanli,
          RoseChartData: [
            {
              name: '食用',
              value: 85,
            },
            {
              name: '调味',
              value: 60,
            },
            {
              name: '药用',
              value: 40,
            },

            {
              name: '腌制腊蒜',
              value: 35,
            },
          ],
          BubbleChartData: [
            [40, 40, 150, "大蒜"],
            [16, 20, 100, "小蒜"],
            [38, 10, 50, "胡蒜"],
            [30, 30, 130, "泽蒜"],

          ]
        },
        {
          id: 4,
          name: '薤',
          description: [
            { source: '《尔雅》曰', content: '“薤  ，鸿荟。”注曰：“薤菜也。' },

          ],
          photo: jiuImg,
          tubiao: jiuli,
          RoseChartData: [

            {
              name: '加工',
              value: 90,
            },
            {
              name: '食用',
              value: 50,
            },
            {
              name: '药用',
              value: 38,
            },

            {
              name: '其他',
              value: 32,
            },

          ],
          BubbleChartData: [
            [40, 40, 150, "大藠头"],
            [16, 20, 100, "小藠头"],
            [38, 10, 50, "野薤"],
            [25, 30, 130, "红藠头"],

          ]
        },
        {
          id: 5,
          name: '葱',
          description: [
            { source: '《尔雅》曰', content: '茖，山葱。”注曰：“茖葱，细茎大叶。' },
            { source: '《广雅》曰', content: '“藿、 种葱第二十一 、 种葱第二十一 ，葱也；其蓊谓之薹。' },
            { source: '《广志》曰', content: '葱有冬春二葱。有胡葱、木葱、山葱 ' },
          ],
          photo: congImg,
          tubiao: congli,
          RoseChartData: [
            {
              name: '食用',
              value: 105,
            },
            {
              name: '腌制',
              value: 33,
            },
            {
              name: '药用（辛温解表）',
              value: 37,
            },

            {
              name: '调味',
              value:45,
            },
          ],
          BubbleChartData: [
            [40, 40, 150, "山葱"],
            [16, 20, 100, "胡葱"],
            [38, 10, 50, "木葱"],
            [30, 25, 130, "紫葱"],

          ]
        },
        {
          id: 6,
          name: '韭',
          description: [
            { source: '王彪之《关中赋》曰', content: '蒲、韭冬藏”也。' },
            { source: '《广志》曰', content: '白弱韭，长一尺，出蜀汉。' },
          ],
          photo: jiucaiImg,
          tubiao: jiucaili,
          RoseChartData: [
            {
              name: '食用',
              value: 130,
            },
            {
              name: '观赏',
              value: 40,
            },
            {
              name: '药用',
              value: 45,
            },

            {
              name: '其他',
              value:35,
            },
          ],
          BubbleChartData: [
            [41, 40, 150, "宽叶韭"],
            [16, 19, 100, "根韭"],
            [38, 10, 50, "花韭"],
            [30, 30, 130, "黄韭"],

          ]
        },
        {
          id: 7,
          name: '芥菜',
          description: [
            { source: '《吴氏本草》云', content: '芥蒩，一名水苏，一名劳抯。' },

          ],
          photo: jiecaiImg,
          tubiao: jiecaili,
          RoseChartData: [
            {
              name: '食用',
              value: 70,
            },
            {
              name: '腌制泡菜',
              value: 60,
            },
            {
              name: '调味',
              value: 50,
            },

            {
              name: '其他',
              value: 40,
            },
          ],
          BubbleChartData: [
            [40, 40, 150, "蜀芥"],
            [16, 20, 100, "芸薹"],
            [38, 10, 50, "芥子"],
            [32, 25, 120, "甘蓝"],

          ]
        },
        {
          id: 8,
          name: '芫荽',
          description: [
            { source: '《齐名要术》中', content: '无特别描述' },
          ],
          photo: yuanImg,
          tubiao: yuanli,
          RoseChartData: [
            {
              name: '食用',
              value: 75,
            },
            {
              name: '腌渍',
              value: 60,
            },
            {
              name: '药用',
              value: 50,
            },

            {
              name: '香料',
              value: 35,
            },
          ],
          BubbleChartData: [
            [40, 40, 150, "大叶芫荽"],
            [18, 20, 110, "小叶芫荽"],
            [38, 15, 50, "紫茎芫荽"],
            [30, 30, 130, "野生芫荽"],

          ]
        },
        {
          id: 9,
          name: '兰香',
          description: [
            { source: '《广雅》曰', content: '兰香者  ，罗勒也；中国为石勒讳  ，故改，今人因以名焉。且兰香之目，美于罗勒之名，故即而用之。' },
            { source: '韦弘《赋叙》', content: '“罗勒者，生昆仑之丘，出西蛮之俗。' },
            { source: '《博物志》曰', content: '今世大叶而肥者，名朝兰香也。' },
          ],
          photo: lanxiangImg,
          tubiao: lanxiangli,
          RoseChartData: [
            {
              name: '食用',
              value: 80,
            },
            {
              name: '腌渍',
              value: 60,
            },
            {
              name: '药用',
              value: 45,
            },

            {
              name: '留种繁殖',
              value:35,
            },
          ],
          BubbleChartData: [
            [40, 40, 150, "甜罗勒"],
            [16, 20, 90, "紫罗勒"],
            [38, 10, 50, "圣罗勒"],
            [30, 30, 130, "九层塔"],

          ]
        },
        {
          id: 10,
          name: '荏蓼',
          description: [
            { source: '《广雅》曰', content: '紫苏、姜芥、薰葇  ，与荏同时  ，宜畦种。' },
            { source: '《尔雅》曰', content: '“蔷，虞蓼。”  注云：“虞蓼，泽蓼也  。”“苏，桂荏。”“苏，荏类，故名桂荏也。' },
            { source: '《本草》曰', content: '“芥蒩（音租），一名水苏 ' },

          ],
          photo: renliaoImg,
          tubiao: renliaoli,
          RoseChartData: [
            {
              name: '食用',
              value: 80,
            },
            {
              name: '榨油',
              value: 50,
            },
            {
              name: '药用',
              value:35,
            },

            {
              name: '腌制酱料',
              value: 45,
            },
            {
              name: '留种',
              value: 40,
            },
          ],

          BubbleChartData: [
            [40, 40, 150, "姜芥"],
            [15, 30, 100, "薰葇"],
            [38, 10, 50, "荏"],
            [30, 30, 130, "紫苏"],
            [25, 15, 90, "水苏"],
            [12, 12, 110, "泽蓼"],

          ]
        },
        {
          id: 11,
          name: '姜',
          description: [
            { source: '《字林》曰', content: '姜，御湿之菜。' },
            { source: '潘尼曰', content: '南夷之姜。' },

          ],
          photo: jiangImg,
          tubiao: jiangli,
          RoseChartData: [
            {
              name: '食用',
              value: 90,
            },
            {
              name: '加工',
              value: 40,
            },
            {
              name: '药用',
              value: 55,
            },

            {
              name: '留种繁殖',
              value: 35,
            },
          ],
          BubbleChartData: [
            [40, 40, 150, "仔姜"],
            [16, 20, 100, "老姜"],
            [38, 10, 50, "大肉姜"],
            [30, 30, 130, "野姜"],

          ]
        },
        {
          id: 12,
          name: '襄荷',
          description: [
            { source: '《说文》曰', content: '蘘荷，一名葍蒩' },
            { source: '《搜神记》曰 ', content: '“蘘荷，或谓嘉草。' },
            { source: '《尔雅》曰', content: '芹，楚葵也' },
            { source: '《本草》曰', content: '水斳，一名水英。' },
            { source: '《诗义疏》曰', content: '苦菜，青州谓之芑。' },
          ],
          photo: xiangheImg,
          tubiao: xiangheli,
          RoseChartData: [
            {
              name: '食用',
              value: 80,
            },
            {
              name: '醋渍加工',
              value: 60,
            },
            {
              name: '药用',
              value: 45,
            },

            {
              name: '观赏',
              value: 35,
            },
          ],
          BubbleChartData: [
            [40, 40, 150, "襄荷"],
            [16, 20, 100, "水芹"],
            [38, 10, 50, "野茴香"],
            [30, 30, 130, "水英"],
            [32, 25, 80, "苦菜"],

          ]
        },
        {
          id: 13,
          name: '苜蓿',
          description: [
            { source: '《汉书·西域传》曰', content: '罽宾有苜蓿  。大宛马，武帝时得其马。汉使采苜蓿种归，天子益种离宫别馆旁。' },

            { source: '《西京杂记》曰 ', content: '乐游苑自生玫瑰树，下多苜蓿。苜蓿，一名‘怀风’，时人或谓‘光风’；光风在其间，常肃然自照其花，有光彩，故名苜蓿‘怀风’。茂陵人谓之‘连枝草’。' },
          ],
          photo: musuImg,
          tubiao: musuli,
          RoseChartData: [
            {
              name: '饲用（牧草）',
              value: 100,
            },
            {
              name: '食用',
              value: 45,
            },
            {
              name: '改良土壤',
              value: 40,
            },

            {
              name: '留种繁殖',
              value: 35,
            },
          ],
          BubbleChartData: [
            [40, 40, 150, "苜蓿"],
            [16, 20, 100, "黑麦草"],
            [38, 10, 50, "三叶草"],
            [30, 30, 130, "苏丹草"],

          ]
        },
        // 添加更多青圃数据，例如：
      ],
    };
  },
  computed: {
    isQingpuChapter() {
      return this.selectedQingpu !== null;
    },
    formattedDescription() {
      if (!this.selectedQingpu || !this.selectedQingpu.description) return '';
      let formattedText = '';

      this.selectedQingpu.description.forEach(item => {
        formattedText += `<span style="color: rgba(67,9,9,0.8); "><strong>${item.source}：</strong></span>${item.content}<br>`;
      });

      return formattedText.trim();
    },
  },
  methods: {
    goToHome() {
      this.$router.push('/qingpu');
    },
    getMapData(qingpuName) {
      switch (qingpuName) {
        case '龙葵':
          return {
            "江西省": 1,
            "湖南省": 1,
            "四川省": 1,
            "河北省": 1,
            "山东省": 1
          };
        case '芜青':
          return {
            "甘肃省": 1,
            "青海省": 1,
            "山西省": 1,
          };
        case '蒜':
          return {
            "河南省": 1,
            "江苏省": 1,
            "山东省": 1
          };
        case '薤':
          return {
            "湖北省": 1,
            "湖南省": 1,
            "广西省": 1,
          };
        case '葱':
          return {
            "辽宁省": 1,
            "河南省": 1,
            "河北省": 1,
            "山东省": 1
          };
        case '韭':
          return {
            "陕西省": 1,
            "河南省": 1,
            "四川省": 1,
            "河北省": 1,
            "山东省": 1,
            "甘肃省": 1

          };
        case '芥菜':
          return {
            "陕西省": 1,
            "云南省": 1,
            "四川省": 1,
            "河南省": 1,
            "山西省": 1
          };
        case '芫荽':
          return {
            "河南省": 1,
            "河北省": 1,
            "甘肃省": 1,
            "新疆省": 1,
            "山东省": 1,
            "江苏省": 1
          };
        case '兰香':
          return {
            "广东省": 1,
            "福建省": 1,
            "浙江省": 1,
            "江苏省": 1,
            "云南省": 1
          };
        case '荏蓼':
          return {
            "河北省": 1,
            "山西省": 1,
            "陕西省": 1,
            "甘肃省": 1,
            "湖南省": 1,
            "湖北省": 1,
            "广东省": 1,
            "广西省": 1

          };
        case '姜':
          return {
            "湖南省": 1,
            "湖北省": 1,
            "四川省": 1,
            "广东省": 1,
            "广西省": 1,
            "云南省": 1,
            "贵州省": 1,
            "山东省": 1
          };
        case '襄荷':
          return {
            "湖北省": 1,
            "云南省": 1,
            "四川省": 1,
            "广西省": 1,
            "贵州省": 1
          };
        case '苜蓿':
          return {
            "甘肃省": 1,
            "新疆省": 1,
            "内蒙古": 1,
            "河北省": 1,
            "黑龙江省": 1
          };
        default:
          return {};
      }
    },
  },
  created() {
    const chapterId = this.$route.params.id;
    console.log('Navigating to:', chapterId); // 添加调试信息

    if (chapterId) {
      const qingpuId = parseInt(chapterId, 10);
      console.log('Parsed Qingpu ID:', qingpuId); // 添加调试信息

      if (!isNaN(qingpuId)) {
        this.selectedQingpu = this.qingpus.find(qingpu => qingpu.id === qingpuId);
        console.log('Selected Qingpu:', this.selectedQingpu); // 添加调试信息
      } else {
        console.log('Invalid Qingpu ID'); // 添加调试信息
      }
    } else {
      console.log('No chapter ID provided'); // 添加调试信息
    }
  },
};
</script>

<style scoped>
@font-face {
  font-family: '默陌老屋手迹';
  src: url('@/assets/font/默陌老屋手迹.TTF') format('truetype');
}

@font-face {
  font-family: '宋体';
  src: url('@/assets/font/simsun.ttf') format('truetype');
}

@font-face {
  font-family: '李旭科书法';
  src: url('@/assets/font/李旭科书法.TTF') format('truetype');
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
  /* 确保按钮在最上层 */
  transition: background-color 0.3s ease, box-shadow 0.3s ease; /* 添加过渡效果 */
}

.back-to-home-button:hover {
  background-color: rgba(67, 9, 9, 0.8); /* 改变背景颜色 */
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2); /* 添加阴影效果 */
}
.map{
  position: fixed;
  top: 46vh;
  left: 11vw;
  font-size: 1.8vw;
  color: rgba(7, 7, 7, 0.8);
  /* 根据屏幕大小调整字体 */
  font-family: '李旭科书法', sans-serif;
  z-index: 1000;
}
.xuqiu{
  position: fixed;
  bottom: 13vh;
  left: 15vw;
  font-size: 1.8vw;
  color: rgba(7, 7, 7, 0.8);
  /* 根据屏幕大小调整字体 */
  font-family: '李旭科书法', sans-serif;
  z-index: 1000;
}
.zhonglei{
  position: fixed;
  bottom: 13vh;
  right: 15vw;
  font-size: 1.8vw;
  color: rgba(7, 7, 7, 0.8);
  /* 根据屏幕大小调整字体 */
  font-family: '李旭科书法', sans-serif;
  z-index: 1000;
}
.yongtu{
  position: fixed;
  top: 42vh;
  right: 15vw;
  font-size: 1.8vw;
  color: rgba(7, 7, 7, 0.8);
  /* 根据屏幕大小调整字体 */
  font-family: '李旭科书法', sans-serif;
  z-index: 1000;
}


.chapter-detail {
  display: flex;
  flex-direction: column;
  width: 100%;
  /* 左右拉伸，占满宽度 */
  height: 100%;
  /* 上下拉伸，占满高度 */
  background-image: url('@/assets/background.jpg');
  background-size: 100% 100%;
  /* 强制背景图拉伸以适应容器 */
  background-position: center;
  /* 背景图居中显示 */
  background-repeat: no-repeat;
  /* 防止背景图重复 */
  position: relative;
  overflow: hidden;
  /* 防止背景溢出 */
}

.qingpu-chapter {
  display: flex;
  justify-content: space-between;
  align-items: stretch;
  height: 100%;
  position: relative;
}

.left-section,
.middle-section,
.right-section {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.left-section {
  width: 30%; /* 左侧宽度 */
  padding: 1vw;
}

.xiaotubiao {
  width: 20vw; /* 固定宽度 */
  height: 20vh; /* 固定高度 */
  margin-top: 10vh;
  margin-left: 10vw;
  border-radius: 10%;
  background-color: rgba(206, 229, 233, 0.3);
  display: flex;
  justify-content: center;
  align-items: center; /* 确保图片居中 */
}

.xiaotubiao img {
  width: 90%; /* 让图片宽度适应容器 */
  height: 90%; /* 让图片高度适应容器 */
  object-fit: contain; /* 保持图片的比例，适应容器 */
  opacity: 0.8;
}

.middle-section {
  width: 40%; /* 中间宽度 */
  padding: 1vw;
}

.right-section {
  width: 30%; /* 右侧宽度 */
  padding: 1vw;
  display: flex;
  flex-direction: column;
  gap: 20px; /* 图表之间的间距 */
}

.map-container {
  width: 100%;
  height: 50vh;
}

.photo-container {
  display: flex; /* 使用 flexbox 来居中对齐 */
  justify-content: center; /* 水平居中 */
  align-items: center; /* 垂直居中 */
  cursor: pointer;
  padding: 0;
  position: relative;
  height: 100vh; /* 设置容器的高度为视口高度，确保垂直居中 */
  z-index: 1;
}

.photo-container img {
  max-width: 100%; /* 设置最大宽度 */
  max-height: 80vh; /* 设置最大高度 */
  object-fit: contain; /* 保持图片的纵横比 */
  border-radius: 5px;
  transition: transform 0.2s ease-in-out;
  display: block;
}

.photo-container img:hover {
  transform: scale(1.1); /* 放大效果 */
}

.background-blur {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: url('@/assets/background.jpg');
  background-size: 100% 100%;
  filter: blur(6px);
  z-index: 0; /* 将 z-index 调低 */
}

.qingpu-name {
  position: absolute;
  bottom: 43vh;
  left: 50%;
  transform: translateX(-50%); /* 居中 */
  font-size: 2.4em;
  color: rgba(41, 31, 106, 0.9);
  font-family: '默陌老屋手迹', sans-serif;
  text-align: center;
  padding: 5px;
  border-radius: 5px;
  z-index: 2; /* 确保编号和名称在图片之上 */
}

.qingpu-description {
  position: absolute;
  top: 56vh;
  left: 50%;
  transform: translateX(-50%); /* 居中 */
  font-size: 1em;
  color: rgb(14, 14, 14);
  font-family: '宋体', sans-serif;
  padding: 5px;
  border-radius: 5px;
  z-index: 2; /* 确保编号和名称在图片之上 */
  white-space: pre-wrap; /* 保留空白符序列，但是正常地进行换行 */
  text-align: left; /* 设置文本左对齐 */
}

.back-to-qingpus {
  text-decoration: none;
}

.rose-chart-container {
  width: 30vw;
  height: 40vh;
  position: fixed;
  right: 2vw;
  top: 5vh;
}

.bubble-chart-container {
  width: 30vw;
  height: 50vh;
  position: fixed;
  right: 10vw;
  bottom: 3vh;
}
</style>




