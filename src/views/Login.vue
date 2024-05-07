<template>
    <div @click="toLogin">登录</div>
    <SvgIcon name="manager" />
    <svg class="svg-icon" aria-hidden="true">
      <use class="svg-use" href="#manager" />
    </svg>
  </template>
  
  <script lang="ts" setup>
  import { useRouter } from 'vue-router'
  import SvgIcon from '@/components/svgIcon/index.vue'

  const router = useRouter()
  function toLogin() {
    console.log('登录ing');
  
    router.push({
      name: 'dataAll'
    })
  }
  </script>
  
  <style scope>
  .svg-icon {
    vertical-align: -0.1em; /* 因icon大小被设置为和字体大小一致，而span等标签的下边缘会和字体的基线对齐，故需设置一个往下的偏移比例，来纠正视觉上的未对齐效果 */
    fill: currentColor; /* 定义元素的颜色，currentColor是一个变量，这个变量的值就表示当前元素的color值，如果当前元素未设置color值，则从父元素继承 */
    overflow: hidden;
  }
  </style>