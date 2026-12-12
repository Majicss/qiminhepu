import { createRouter, createWebHashHistory } from 'vue-router';
import Home from '../views/首页.vue';
import LinQinDetail from '../views/林檎-页面详情.vue';
import LinQinDirectory from '../views/林檎-目录.vue';
import CropDirectory from '../views/百谷-目录.vue';
import ChapterDetail from '../views/百谷-页面详情.vue';
import QingpuDirectory from '../views/青圃-目录.vue'
import QingpuDetail from '../views/青圃-详情.vue'
import ShuYiDirectory from '../views/树艺-目录.vue'
import ShuYiDetail from '../views/树艺-页面详情.vue'
import JiangJia from "../views/jiangjia.vue";
import You from "../views/林檎右.vue";
import Zuo from"../views/林檎左.vue";

const routes = [
    {
        path: '/',
        name: 'Home',
        component: Home,
    },
    {
        path: '/crop-directory',
        name: 'CropDirectory',
        component: CropDirectory,
    },
    {
        path: '/linqin-directory',
        name: ' LinQinDirectory',
        component: LinQinDirectory,
    },
    {
        path: '/linqin/:id',
        name: 'LinQinDetail',
        component: LinQinDetail,
    },
    {
        path: '/chapter/:id',
        name: 'ChapterDetail',
        component: ChapterDetail,
    },
    {
        path: '/qingpu',
        name: 'QingpuDirectory',
        component: QingpuDirectory,
    },
    {
        path: '/qingpu/:id',
        name: 'QingpuDetail',
        component: QingpuDetail,
    },
    {
        path: '/another-page',
        name: 'You',
        component: You,
    },
  {
    path: '/another-pagez/:id',
    name: 'Zuo',
    component: Zuo,
  },
    {
      path: '/shuyi',
      name: 'ShuYiDirectory',
      component: ShuYiDirectory,
    },
    {
        path: '/shuyi/:id',
        name: 'ShuYiDetail',
        component: ShuYiDetail,
    },

  {
    path: '/jiangjia',
    name: 'JiangJia',
    component: JiangJia,
  },
];

const router = createRouter({
    history: createWebHashHistory(),
    routes,
});

export default router;




