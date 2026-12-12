<template>
  <button @click="goToHome" class="back-to-home-button">
    返回首页
  </button>
  <div class="qingpu-directory" id="app">
    <!-- 背景图片 -->
    <div class="background-blur"></div>

    <!-- 青圃列表 -->
    <div class="qingpu-list">
      <transition-group name="card-transition" tag="div">
        <div v-for="(qingpu, index) in qingpus"
             :key="qingpu.id"
             class="qingpu-item"
             :style="{
               left: qingpu.xPercent + '%',
               top: qingpu.yPercent + '%',
               transitionDelay: `${index * 0.1}s`,
               opacity: isExpanded ? 1 : 1,  // 初始状态保持可见
               transform: isExpanded ? `translate(-50%, -50%) scale(1)` : `translate(-50%, -50%) scale(0.5)`
             }"
             @click="selectQingpu(qingpu)">

          <img :src="qingpu.image" :alt="qingpu.name" class="qingpu-image" @load="handleImageLoad" @error="handleImageError">
          <div class="qingpu-name"><span class="custom-font">{{ getChineseNumber(index) }}</span>{{ qingpu.name }}</div>
        </div>
      </transition-group>
    </div>
  </div>
</template>

<script>
// 导入图片
import longkuiImg from '@/assets/青圃/龙葵.png';
import wujingImg from '@/assets/青圃/芜菁.png';
import suanImg from '@/assets/青圃/蒜.png';
import xieImg from '@/assets/青圃/薤.png';
import congImg from '@/assets/青圃/葱.png';
import jiuImg from '@/assets/青圃/韭.png';
import jiecaiImg from '@/assets/青圃/芥菜.png';
import yansuiImg from '@/assets/青圃/芫荽.png';
import lanxiangImg from '@/assets/青圃/兰香.png';
import renliaoImg from '@/assets/青圃/荏蓼.png';
import jiangImg from '@/assets/青圃/姜.png';
import xiangheImg from '@/assets/青圃/襄荷.png';
import muxuImg from '@/assets/青圃/苜蓿.png';

export default {
  data() {
    return {
      qingpus: [
        { id: 1, name: '龙葵', image: longkuiImg, x: 300, y: 150 },
        { id: 2, name: '芜菁', image: wujingImg, x: 570, y: 150 },
        { id: 3, name: '蒜', image: suanImg, x: 830, y: 150 },
        { id: 4, name: '薤', image: xieImg, x: 1100, y: 150 },
        { id: 5, name: '葱', image: congImg, x: 200, y: 400 },
        { id: 6, name: '韭', image: jiuImg, x: 460, y: 400 },
        { id: 7, name: '芥菜', image: jiecaiImg, x: 700, y: 400  },
        { id: 8, name: '芫荽', image: yansuiImg, x: 960, y: 400 },
        { id: 9, name: '兰香', image: lanxiangImg, x: 1200, y: 400 },
        { id: 10, name: '荏蓼', image: renliaoImg, x: 300, y: 650},
        { id: 11, name: '姜', image: jiangImg, x: 570, y: 650 },
        { id: 12, name: '襄荷', image: xiangheImg, x: 830, y: 650  },
        { id: 13, name: '苜蓿', image: muxuImg, x: 1100, y: 650}
      ],
      isExpanded: false,
      loadedImages: 0
    };
  },

  methods: {
    getChineseNumber(index) {
      const chineseNumbers = [
        '十七', '十八', '十九',
        '二十', '二十一', '二十二','二十三', '二十四',
        '二十五', '二十六', '二十七','二十八', '二十九'
      ];

      return `第${chineseNumbers[index]} `;
    },
    handleImageLoad() {
      this.loadedImages++;
      console.log('图片加载成功，已加载数量:', this.loadedImages);
    },

    handleImageError(e) {
      console.error('图片加载失败:', e.target.src);
    },

    goToHome() {
      this.$router.push('/');
    },

    updateQingpuPositions() {
      // 更新每个图片的位置
      const scaleFactorX = window.innerWidth / 1440;
      const scaleFactorY = window.innerHeight / 825;

      this.qingpus.forEach(qingpu => {
        const adjustedX = qingpu.x * scaleFactorX;
        const adjustedY = qingpu.y * scaleFactorY;

        qingpu.xPercent = (adjustedX / window.innerWidth) * 100;
        qingpu.yPercent = (adjustedY / window.innerHeight) * 100;
      });
    },

    selectQingpu(qingpu) {
      this.$router.push(`/qingpu/${qingpu.id}`);
    }
  },

  mounted() {
    console.log('组件已挂载');
    console.log('图片列表:', this.qingpus);

    // 初始状态下将所有图片放在屏幕中心
    this.qingpus.forEach(qingpu => {
      qingpu.xPercent = -50; // 居中
      qingpu.yPercent = -50; // 居中
    });

    // 等待图片加载完成后开始动画
    const checkImagesLoaded = setInterval(() => {
      if (this.loadedImages === this.qingpus.length) {
        clearInterval(checkImagesLoaded);
        console.log('所有图片加载完成，开始动画');

        // 延迟3秒后开始发牌动画
        setTimeout(() => {
          this.isExpanded = true;
          this.updateQingpuPositions();
        }, 750); // 延迟3秒后开始发牌动画
      }
    }, 100);
  }
};
</script>

<style scoped>
@font-face {
  font-family: '李旭科书法';
  src: url('@/assets/font/李旭科书法.TTF') format('truetype');
  font-weight: normal;
  font-style: normal;
}
.custom-font {
  font-family: '李旭科书法', sans-serif;
  font-size: 1.7vw;
  color: rgba(33, 26, 83, 0.9);

}
.qingpu-directory {
  position: relative;
  height: 100vh;
  overflow: hidden;
}

.background-blur {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: url('@/assets/background.jpg');
  background-size: 100% 100%; /* 背景图像完全拉伸 */
  filter: blur(8px);
  z-index: 1; /* 将 z-index 调低 */
}

.qingpu-list {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 2; /* 确保列表在背景之上 */
}

.qingpu-item {
  position: absolute;
  cursor: pointer;
  transform: translate(-50%, -50%);
  opacity: 1; /* 初始状态图片可见 */
  will-change: transform, opacity;
}

.qingpu-image {
  width: 15.5vw;  /* 修改宽度为300px */
  height: 15.5vw; /* 修改高度为300px */
  object-fit: cover;
  border-radius: 10px;
  transition: transform 0.3s ease;
  display: block;
}


.qingpu-name {
  position: absolute;
  bottom: 4px; /* 使文字靠近图片底部 */
  left: 50%;
  transform: translateX(-50%); /* 居中 */
  font-size: 2.6em;
  color: rgba(41, 31, 106, 0.9);
  font-family: 'Feibo', sans-serif;
  text-align: center;
  padding: 5px;
  border-radius: 5px;
}

.qingpu-item:hover .qingpu-image {
  transform: scale(1.1);
}

.qingpu-item:hover .qingpu-name {
  color: #7e1414;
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
  z-index: 1000; /* 确保按钮在最上层 */
}

.back-to-home-button:hover {
  background-color: rgba(67, 9, 9, 0.8);
}
</style>

