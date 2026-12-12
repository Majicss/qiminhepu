<template>
  <button @click="goTolinqinDirectory" class="back-to-linqins-button">
    返回首页
  </button>
  <div class="linqin-directory" id="app">
    <!-- 背景图片部分保持不变 -->
    <img
      src="@/assets/百谷/目录3.png"
      alt="linqin Background"
      class="background-photo"
      ref="backgroundImage"
      @load="onImageLoad"
    />
    <div class="background-blur"></div>
    <div class="goBack" >林檎</div>

    <!-- 作物列表修改部分 -->
    <div class="linqin-list">
      <div v-for="(linqin, index) in linqins" :key="index"
           class="linqin-item"
           @click="selectLinqin(linqin)"
           :style="{ left: linqin.xPercent + '%', top: linqin.yPercent + '%' }"
           :class="{ 'small-spacing': index !=7 }">  <!-- 新增动态class -->
        <div><span class="di">第</span><span class="custom-font">{{ getChineseNumber(index) }}</span>&nbsp{{ linqin.name }}</div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      linqins: [
        {id: 33, name: '枣', x: 235, y: 200},
        {id: 34, name: '桃柰', x: 293, y: 200},
        {id: 35, name: '李', x: 348, y: 200},
        {id: 36, name: '梅杏', x: 407, y: 200},
        {id: 37, name: '梨', x: 468, y: 200},
        {id: 38, name: '栗', x: 522, y: 200},
        {id: 39, name: '柰', x: 580, y: 200},
        {id: 40, name: '柿', x: 634, y: 200},
        {id: 41, name: '石榴', x: 693, y: 200},
        {id: 42, name: '木瓜', x: 752, y: 200},
        {id: 43, name: '椒', x: 810, y: 200},
        {id: 44, name: '茱萸', x: 867, y: 200}
      ],
      backgroundImage: null,
      imageWidth: 0,
      imageHeight: 0,
      imageTop: 0,
      imageLeft: 0
    };
  },

  methods: {
    goTolinqinDirectory() {
      this.$router.push('/');
    },
    getChineseNumber(index) {
      const chineseNumbers = [
        '三十三', '三十四', '三十五', '三十六', '三十七',
        '三十八', '三十九', '四十', '四十一', '四十二',
        '四十三', '四十四'
      ];
      return chineseNumbers[index];
    },

    onImageLoad() {
      const img = this.$refs.backgroundImage;
      const rect = img.getBoundingClientRect();
      this.imageWidth = img.width;
      this.imageHeight = img.height;
      this.imageTop = rect.top;
      this.imageLeft = rect.left;

      // 更新作物的坐标，相对于背景图
      this.updateLinqinPositions();
    },
    updateLinqinPositions() {
      const scaleFactorX = this.imageWidth / 1440; // 假设原始图片宽度为1440px
      const scaleFactorY = this.imageHeight / 825; // 假设原始图片高度为825px

      this.linqins.forEach(linqin => {
        const adjustedX = (linqin.x * scaleFactorX - this.imageLeft);
        const adjustedY = (linqin.y * scaleFactorY - this.imageTop);

        linqin.xPercent = (adjustedX / this.imageWidth) * 100;
        linqin.yPercent = (adjustedY / this.imageHeight) * 100;
      });
    },
    selectLinqin(linqin) {
      if (linqin.id === 36) {
        this.$router.push('/another-page');
      }
      else if (linqin.id === 37 || linqin.id === 42) {
        this.$router.push(`/another-pagez/${linqin.id}`);
      }

      else {
        this.$router.push(`/linqin/${linqin.id}`);
      }
    }
  },
};
</script>

<style scoped>
@font-face {
  font-family: '李旭科书法';
  src: url('@/assets/font/李旭科书法.TTF') format('truetype');
  font-weight: normal;
  font-style: normal;
}

@font-face {
  font-family: 'Feibo';
  src: url('@/assets/font/飞波正点体.OTF') format('opentype');
  font-weight: normal;
  font-style: normal;
}

.linqin-directory {
  position: relative;
  height: 100vh;
  overflow: hidden;
}

.goBack {
  position: absolute;
  top: 43%;
  left: 14.5%;
  font-size: 3vw;
  color: rgba(57, 7, 7, 0.9);
  font-family: 'Feibo', sans-serif;
  z-index: 3;
  cursor: pointer;
  transition: color 0.3s ease, transform 0.3s ease;
  writing-mode: vertical-rl;
  letter-spacing: 1.2vw;
}

.goBack:hover {
  color: #7e1414;
  transform: scale(1.2);
}

.background-photo {
  position: absolute;
  top: 46%;
  left: 50%;
  width: 120%;
  height: 120%;
  object-fit: cover;
  z-index: 1;
  transform: translate(-50%, -50%);
}

.background-blur {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: url('@/assets/background.jpg');
  background-size: cover;
  filter: blur(8px);
  z-index: 0;
}

.custom-font {
  font-family: '李旭科书法', sans-serif;
  font-size: 2.4vw;

}

.linqin-list {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 2;
}

.back-to-linqins-button {
  position: fixed; /* 固定定位，使按钮浮动 */
  top: 20px; /* 距离顶部20px */
  right: 100px; /* 距离右边20px */
  background-color: rgba(67, 9, 9, 0.5);
  color: rgba(255, 255, 255, 0.8);
  padding: 1vh 2vh;
  border: none;
  border-radius: 35%;
  cursor: pointer;
  font-size: 1.4em;
  font-family: 'ziti', sans-serif;
  z-index: 1000; /* 确保按钮浮动在页面顶部 */
}

.back-to-linqins-button:hover {
  background-color: rgba(67, 9, 9, 0.8);
}
.di{
  font-family: 'ziti', sans-serif;
  z-index: 1000; /* 确保按钮浮动在页面顶部 */
}
.linqin-item {
  position: absolute;
  cursor: pointer;
  font-size: 2.6vw;
  color: rgba(67, 9, 9, 0.9);
  font-family: 'Feibo', sans-serif;
  transition: color 0.3s ease, transform 0.3s ease;
  white-space: nowrap;
}

.linqin-item div {
  display: inline-block;
  writing-mode: vertical-rl;
  letter-spacing: 1vw; /* 默认间距 */
  transition: letter-spacing 0.3s ease; /* 添加过渡效果 */
}

/* 新增针对11-13的间距调整 */
.linqin-item.small-spacing div {
  letter-spacing: 0.18vw !important; /* 缩小间距 */
  margin-right: -0.3vw; /* 微调对齐 */
}

.prefix {
  margin-right: 0.7vw; /* "第"与数字之间的间距，可根据需要调整 */
  font-family: '李旭科书法', sans-serif;
  font-size: 2.4vw;
}

.number {
  letter-spacing: 0.1vw; /* 数字之间的间距变小，可根据需要调整 */
  font-family: '李旭科书法', sans-serif;
  font-size: 2.4vw;
}

.linqin-item:hover {
  color: #973030;
  transform: scale(1.1);
}
</style>




