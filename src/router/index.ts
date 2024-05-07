// 路由配置文件
import {
    createRouter,
    createWebHashHistory,
    RouteRecordRaw
  } from 'vue-router'
  
  const routes: Array<RouteRecordRaw> = [
    {
      path: '/',
      redirect: '/login'
    },
    {
      path: '/dataAll',
      name: 'dataAll',
      component: () => import('../views/dataAll.vue') // 懒加载组件
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('@/views/login.vue') // 懒加载组件
    }
  ]
  
  const router = createRouter({
    scrollBehavior: () => ({ left: 0, top: 0 }),
    history: createWebHashHistory(),
    routes
  })
  
  // router.beforeEach((to, from, next) => {
  //   next()
  // })
  
  export default router
  