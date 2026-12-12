<template>
  <button @click="goToHomeDirectory" class="back-to-home-button">
    返回首页
  </button>
  <div class="background-container-wrapper">
    <div class="background-container" ref="container1" @click="toggleAnimation"></div>
    <div class="background-container" ref="container2" @click="toggleAnimation"></div>
  </div>
</template>

<script>
export default {
  name: 'JiangJia',
  data() {
    return {
      position1: 0, // 第一个背景图的位置
      position2: 0, // 第二个背景图的位置（初始位置在第一个背景图的右侧）
      scrollSpeed: 1, // 每帧移动速度（像素）
      maxScroll: 0, // 最大移动距离（负值，向左移动）
      animationFrameId: null, // 动画 ID，用于停止
      isPaused: false, // 控制动画是否暂停
      containerWidth: 0, // 容器宽度
      containerHeight: 0, // 容器高度
      imageWidth: 7087, // 图片的实际宽度
      imageHeight: 1181, // 图片的实际高度
    };
  },
  mounted() {
    this.updateContainerDimensions();
    window.addEventListener('resize', this.updateContainerDimensions);
    this.startScrolling();
  },
  beforeDestroy() {
    window.removeEventListener('resize', this.updateContainerDimensions);
    cancelAnimationFrame(this.animationFrameId);
  },
  methods: {
    goToHomeDirectory() {
      this.$router.push('/');
    },
    updateContainerDimensions() {
      this.containerWidth = window.innerWidth;
      this.containerHeight = window.innerHeight; // 减去按钮的高度
      this.position2 = -this.imageWidth + this.containerWidth; // 设置第二个背景图的初始位置
      this.maxScroll = -this.imageWidth + this.containerWidth; // 设置最大滚动距离

      // 更新背景容器的高度
      this.$refs.container1.style.height = `${this.containerHeight}px`;
      this.$refs.container2.style.height = `${this.containerHeight}px`;
    },
    startScrolling() {
      const step = () => {
        if (this.isPaused) {
          cancelAnimationFrame(this.animationFrameId);
          return;
        }
        this.position1 -= this.scrollSpeed;
        this.position2 -= this.scrollSpeed;

        if (this.position1 <= this.maxScroll) {
          this.position1 = 0; // 将第一个背景图重置到起点
        }
        if (this.position2 <= this.maxScroll) {
          this.position2 = 0; // 将第二个背景图重置到起点
        }

        this.$refs.container1.style.transform = `translateX(${this.position1}px)`;
        this.$refs.container2.style.transform = `translateX(${this.position2}px)`;

        this.animationFrameId = requestAnimationFrame(step);
      };
      this.animationFrameId = requestAnimationFrame(step);
    },
    toggleAnimation() {
      this.isPaused = !this.isPaused; // 切换动画状态
      if (!this.isPaused) {
        this.startScrolling(); // 如果取消暂停，则重新开始动画
      }
    },
  },
};
</script>

<style scoped>
.background-container-wrapper {
  width: 100vw; /* 只显示屏幕宽度 */
  height: 100vh; /* 减去按钮的高度 */
  overflow: hidden;
  position: relative;
}

.background-container {
  width: 7087px; /* 设置为图片的实际宽度 */
  height: 100%;
  background-image: url('@/assets/jiangjia.png');
  background-size:100% 100%; /* 让背景适应容器 */
  background-position: left center;
  position: absolute;
  top: 0;
  will-change: transform;
}

.back-to-home-button {
  position: fixed;
  top: 20px;
  right: 100px;
  background-color: rgba(67, 9, 9, 0.5);
  color: rgba(255, 255, 255, 0.8);
  padding: 1vh 2vh;
  border: none;
  border-radius: 10px; /* 修复此处的圆角样式 */
  cursor: pointer;
  font-size: 1.4em;
  font-family: 'ziti', sans-serif;
  z-index: 1000;
}

.back-to-home-button:hover {
  background-color: rgba(67, 9, 9, 0.8);
}
</style>




