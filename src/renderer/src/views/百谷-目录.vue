<template>
  <button @click="goToCropDirectory" class="back-to-crops-button">
    返回首页
  </button>
  <div class="crop-directory" id="app">
    <!-- 背景图片部分保持不变 -->
    <img
        src="@/assets/百谷/目录3.png"
        alt="Crop Background"
        class="background-photo"
        ref="backgroundImage"
        @load="onImageLoad"
    />
    <div class="background-blur"></div>
    <div class="goBack" >百谷</div>

    <!-- 作物列表修改部分 -->
    <div class="crop-list">
      <div v-for="(crop, index) in crops" :key="index"
           class="crop-item"
           @click="selectCrop(crop)"
           :style="{ left: crop.xPercent + '%', top: crop.yPercent + '%' }"
           :class="{ 'small-spacing': index >= 8 }">  <!-- 新增动态class -->
        <div><span class="custom-font">{{ getChineseNumber(index) }}</span>{{ crop.name }}</div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      crops: [
        {id: 1, name: '黍', x: 235, y: 200},
        {id: 2, name: '梁秫', x: 292, y: 200},
        {id: 3, name: '大豆', x: 348, y: 200},
        {id: 4, name: '小豆', x: 410, y: 200},
        {id: 5, name: '雄麻', x: 470, y: 200},
        {id: 6, name: '苴麻', x: 522, y: 200},
        {id: 7, name: '大麦', x: 578, y: 200},
        {id: 8, name: '小麦', x: 637, y: 200},
        {id: 9, name: '水稻', x: 694, y: 200},
        {id: 10, name: '旱稻', x: 752, y: 200},
        {id: 11, name: '胡麻', x: 810, y: 200},
        {id: 12, name: ' 瓜', x: 867, y: 200},
        {id: 13, name: ' 瓠', x: 922, y: 200},
        {id: 14, name: ' 芋', x: 982, y: 200}
      ],
      backgroundImage: null,
      imageWidth: 0,
      imageHeight: 0,
      imageTop: 0,
      imageLeft: 0
    };
  },
  methods: {
    goToCropDirectory() {
      this.$router.push('/');
    },
    getChineseNumber(index) {
      const chineseNumbers = [
        '四', '五',
        '六', '七', '八', '九', '十','十',
        '十一', '十二', '十三', '十四', '十五', '十六',
      ];
      return `第${chineseNumbers[index]} `;
    },
    onImageLoad() {
      const img = this.$refs.backgroundImage;
      const rect = img.getBoundingClientRect();
      this.imageWidth = img.width;
      this.imageHeight = img.height;
      this.imageTop = rect.top;
      this.imageLeft = rect.left;

      // 更新作物的坐标，相对于背景图
      this.updateCropPositions();
    },
    updateCropPositions() {
      const scaleFactorX = this.imageWidth / 1440; // 假设原始图片宽度为1440px
      const scaleFactorY = this.imageHeight / 825; // 假设原始图片高度为825px

      this.crops.forEach(crop => {
        const adjustedX = (crop.x * scaleFactorX - this.imageLeft);
        const adjustedY = (crop.y * scaleFactorY - this.imageTop);

        crop.xPercent = (adjustedX / this.imageWidth) * 100;
        crop.yPercent = (adjustedY / this.imageHeight) * 100;
      });
    },
    selectCrop(crop) {
      this.$router.push({name: 'ChapterDetail', params: {id: `crop-${crop.id}`}});
    },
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

.crop-directory {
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

.crop-list {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 2;
}
.back-to-crops-button {
  position: fixed; /* 固定定位，使按钮浮动 */
  top: 20px; /* 距离顶部20px */
  right: 100px; /* 距离右边20px */
  background-color: rgba(67, 9, 9, 0.5);
  color: rgba(255, 255, 255, 0.8);
  padding: 15px 20px;
  border: none;
  border-radius: 35%;
  cursor: pointer;
  font-size: 1.4em;
  font-family: 'ziti', sans-serif;
  z-index: 1000; /* 确保按钮浮动在页面顶部 */
}
.back-to-crops-button:hover {
  background-color: rgba(67, 9, 9, 0.8);
}
.crop-item {
  position: absolute;
  cursor: pointer;
  font-size: 2.6vw;
  color: rgba(67, 9, 9, 0.9);
  font-family: 'Feibo', sans-serif;
  transition: color 0.3s ease, transform 0.3s ease;
  white-space: nowrap;
}

.crop-item div {
  display: inline-block;
  writing-mode: vertical-rl;
  letter-spacing: 1.1vw;  /* 默认间距 */
  transition: letter-spacing 0.3s ease;  /* 添加过渡效果 */
}

/* 新增针对11-13的间距调整 */
.crop-item.small-spacing div {
  letter-spacing: 0.2vw !important;  /* 缩小间距 */
  margin-right: -0.3vw;  /* 微调对齐 */
}


.crop-item:hover {
  color: #973030;
  transform: scale(1.1);
}
</style>




