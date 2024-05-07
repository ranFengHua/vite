import { createApp } from 'vue'
import 'virtual:svg-icons-register'
// 挂载Element Plus
import ElementPlus from 'element-plus'
//一定要记得引入element的css样式！！！
import 'element-plus/dist/index.css'
import App from './App.vue'
// 挂载路由
import router from './router/index'
// 挂载pinia
import pinia from './store'
import './assets/common.scss'
import svgIcon from './components/svgIcon/index.vue'


createApp(App)
.component('svgIcon', svgIcon)
.use(router)
.use(pinia)
.use(ElementPlus)
.mount('#app')
