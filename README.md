# 齐民禾谱 · 古法新知

把《齐民要术》里的农作物，做成一本可以点、可以看的图鉴。

《齐民要术》是北魏贾思勰写的农业百科全书，现存最早、体系最完整的古代农书。问题是它太难读了：文言文、生僻字多，作物知识散在各章里，计量用的还是石、十六两一斤。齐民禾谱把书里的作物一条条整理出来，按原书章节分成百谷、耕稼、林檎、青圃、树艺五类，每种作物一页，左边是作物图和原文，右边是几张可以交互的图。

<img src="images/01-homepage.jpg" width="800" alt="齐民禾谱首页">

## 演示视频



https://github.com/user-attachments/assets/79ad0dd3-f505-494f-ab71-6dd97691a976



## 下载安装

Windows 版安装包（372 MB）：[点这里下载](https://github.com/Majicss/qiminhepu/releases/download/v1.0.0/Setup.1.0.0.exe)，双击一键安装，装好之后离线也能用，不用联网。历史版本在 [Releases](https://github.com/Majicss/qiminhepu/releases) 里。

## 怎么逛

首页是一幅古画，五个路牌就是五个入口。点进百谷，作物排成一排书脊，黍稷、大豆、小豆、小麦、水稻……点哪本看哪种。

<img src="images/02-baigu-directory.jpg" width="800" alt="百谷目录">

## 每种作物能看到什么

<img src="images/03-crop-detail.jpg" width="800" alt="小麦详情页">

以小麦为例，详情页右边四张图：

- **规模分布地图**：这种作物现在主要种在哪
- **指标雷达图**：时令、土壤、灌溉等维度打分，鼠标放上去能看到打分的原文依据
- **各朝产量图**：北魏、唐、清、现代的相对产量放在一起比
- **播种时令图**：一年里什么时候播、什么时候收，一眼看清

有些作物还有用途转化的桑基图，看它最后变成了什么、转化率多少。

<img src="images/06-qingpu-directory.jpg" width="800" alt="青圃目录">

<img src="images/07-garlic-detail.jpg" width="800" alt="蒜详情页">

<img src="images/08-zicao-detail.jpg" width="800" alt="紫草详情页">

<img src="images/09-meixing-detail.jpg" width="800" alt="梅杏详情页">

## 数据是怎么来的

作物信息大多来自《齐民要术》原文，人工加 AI 辅助提取，整理成统一的数据结构。雷达图不是拍脑袋打的分：先定一套量化标准，比如时令从“全年可播”到“播种窗口极短”分十档，再对照原文表述逐项打分，每项得分都留了原文依据，图上能查。分布和产量数据查了现代资料，来源不一、单位也乱，做了标准化处理，才好放在同一张图里比。

<img src="images/05-scoring-standard.jpg" width="800" alt="作物量化标准">

## 技术

Vue 做界面，ECharts 画图，Electron 打包成桌面版。

## 本地运行与打包

```bash
# 安装依赖
npm install

# 本地运行
npm run dev

# 打包安装包
npm run build:win    # Windows
npm run build:mac    # macOS
npm run build:linux  # Linux
```

## 为什么做这个

《齐民要术》在学术界名气很大，但一直没走出古农学和文学爱好者的小圈子。原因不复杂：读不懂、找不到、记不住。齐民禾谱想试一条路，把古籍内容拆成结构化数据，再用图表重新讲一遍——从读文本变成看图，顺便把古代和现代放在一起比：同样的作物，北魏人怎么种、现在种在哪、产量差多少。古籍不该只躺在书架上。
