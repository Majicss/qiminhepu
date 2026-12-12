<template>
  <div class="home">
    <div @click="navigateToDirectory('baigu')" class="baigu"></div>
    <div @click="navigateToDirectory('shuyi')" class="shuyi"></div>
    <div @click="navigateToDirectory('linqin')" class="linqin"></div>
    <div @click="navigateToDirectory('jiangdao')" class="jiangdao"></div>
    <div @click="navigateToDirectory('qingpu')" class="qingpu"></div>
  </div>
</template>

<script>
export default {
  methods: {
    navigateToDirectory(className) {

      if (className === 'baigu') {
        this.$router.push({ path: '/crop-directory'});
      }
      else if (className === 'qingpu') {
        this.$router.push({ path: '/qingpu' });
      }
      else if (className === 'shuyi') {
        this.$router.push({ path: '/shuyi' });
      }
      else if (className === 'jiangdao') {
        this.$router.push({ path: '/jiangjia' });
      }
      else {
        this.$router.push({ path: '/linqin-directory' });
      }
    },
  },
};
</script>

<style scoped>
.home {
  position: relative; /* 使按钮可以相对于这个容器定位 */
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background: url('@/assets/主界面.png') no-repeat center center fixed; /* 设置背景图片 */
  background-size: 100% 100%; /* 左右覆盖整个屏幕，高度按比例自动调整 */
  background-position: center; /* 背景图水平居中 */
}


.baigu, .shuyi, .linqin, .jiangdao, .qingpu {
  position: absolute; /* 让每个按钮相对于 .home 定位 */
  width: 10.5vw; /* 通过视口宽度来动态设置按钮宽度 */
  height: 10.5vw; /* 通过视口宽度来动态设置按钮高度 */
  background-size: cover; /* 保证图片覆盖按钮区域 */
  background-position: center; /* 背景图片居中显示 */
  border-radius: 50%; /* 保持圆形边框 */
  cursor: pointer; /* 鼠标悬停时变为手形光标 */
  transition: all 0.3s ease;
}

.baigu {
  background-image: url('@/assets/百谷.png'); /* 按钮背景图片 */
  top: 66vh; /* 按钮相对于背景顶部的位置，使用vh单位 */
  left: 21vw; /* 按钮相对于背景左侧的位置，使用vw单位 */
}

.shuyi {
  background-image: url('@/assets/树艺.png');
  top: 73vh;
  left: 56vw;
}

.linqin {
  background-image: url('@/assets/林擒.png');
  top: 71vh;
  left: 44vw;
}

.jiangdao {
  background-image: url('@/assets/讲稼.png');
  top: 60vh;
  left: 7vw;
}

.qingpu {
  background-image: url('@/assets/青圃.png');
  top: 80vh;
  left: 15vw;
}

.baigu:hover, .shuyi:hover, .linqin:hover, .jiangdao:hover, .qingpu:hover {
  opacity: 0.8; /* 鼠标悬停时稍微改变透明度 */
}
</style>

