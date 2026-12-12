# 齐民禾谱 · 古法新知

把《齐民要术》里的作物整理成一本可以点开阅读的图鉴。

《齐民要术》由北魏贾思勰编写，是现存年代最早、内容体系较完整的古代农书之一。书里记载了许多作物和农事经验，但文言文、生僻字和旧式计量单位，让今天的读者不容易读懂；相关内容又分散在不同章节，查找起来也不方便。

齐民禾谱按原书内容整理作物，分为百谷、耕稼、林檎、青圃、树艺五类。每种作物都有独立页面：一侧呈现作物图片和古籍原文，另一侧用交互图表展示相关信息。

<img src="images/01-homepage.jpg" width="800" alt="齐民禾谱首页">

## 演示视频

https://github.com/user-attachments/assets/1a0e9b5a-58e5-4ecf-9ee5-c9ff9d0a5a3c

## 下载安装

Windows 安装包约 372 MB：[下载 Windows 版](https://github.com/Majicss/qiminhepu/releases/download/v1.0.0/Setup.1.0.0.exe)。双击即可安装，安装后可离线使用。历史版本见 [Releases](https://github.com/Majicss/qiminhepu/releases)。

## 怎么逛

首页以一幅古画为背景，五个路牌分别通往五类内容。进入“百谷”，可以看到按书脊排列的作物目录，包括黍稷、大豆、小豆、小麦和水稻等。点击作物即可查看对应页面。

<img src="images/02-baigu-directory.jpg" width="800" alt="百谷目录">

## 每种作物能看到什么

以小麦为例，详情页右侧展示四类图表：

- **规模分布地图**：查看这种作物如今主要种植在哪里。
- **指标雷达图**：从时令、土壤、灌溉等维度呈现量化结果。将鼠标悬停在指标上，可以查看评分所依据的原文。
- **历代产量图**：对比北魏、唐、清和现代的相对产量。
- **播种时令图**：查看一年中的播种和收获时间。

部分作物还配有用途转化桑基图，可以查看作物的用途及转化率。

<img src="images/03-crop-detail.jpg" width="800" alt="小麦详情页">

<img src="images/06-qingpu-directory.jpg" width="800" alt="青圃目录">

<img src="images/07-garlic-detail.jpg" width="800" alt="蒜详情页">

<img src="images/08-zicao-detail.jpg" width="800" alt="紫草详情页">

<img src="images/09-meixing-detail.jpg" width="800" alt="梅杏详情页">

## 数据从哪里来

作物信息主要整理自《齐民要术》原文。整理过程中使用了 AI 辅助提取，并由人工校对、归并为统一的数据结构。

雷达图的评分依据一套量化标准。例如，时令维度按播种窗口的长短分为十档，再对照原文逐项评分。每项评分都保留了对应的原文依据，方便在图表中查阅。

分布和产量数据来自现代资料。由于来源和计量单位不尽相同，项目对数据做了标准化处理，再用于图表对比。

<img src="images/05-scoring-standard.jpg" width="800" alt="作物量化标准">

## 技术

界面使用 Vue 开发，图表由 ECharts 绘制，桌面版通过 Electron 打包。

## 本地运行与打包

```bash
# 安装依赖
npm install

# 本地运行
npm run dev

# 打包
npm run build:win    # Windows
npm run build:mac    # macOS
npm run build:linux  # Linux
```

## 为什么做这个

《齐民要术》常见于古农学和文学研究，但对许多读者来说，阅读和查找都不容易。齐民禾谱尝试把书中的作物资料整理成结构化内容，再用图表呈现，方便浏览和比较。

项目也希望把不同时代的信息放在一起看：北魏时期的作物如何记载，如今主要种在哪里，历代产量又有什么变化。让古籍里的知识更容易读，也更容易查。
