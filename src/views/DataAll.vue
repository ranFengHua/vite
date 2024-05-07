<template>
    <div @click="toLogin">
      首页
    </div>
    <h1 @click="btnName">
      点我显示姓名-{{ store.user?.nickname }}
    </h1>
    <div class="block">
      <span class="demonstration">Picker with quick options</span>
      <el-date-picker v-model="value2" type="date" placeholder="Pick a day" :disabled-date="disabledDate"
        :shortcuts="shortcuts"/>
    </div>
  </template>
  <script lang="ts" setup>
  import { useUserStore } from '../store/useUser.ts'
  import { ref } from 'vue'
  
  const store = useUserStore()
  const value2 = ref('')
  
  function btnName() {
    console.log('点我显示姓名');
    store.setUser({
      id: 0,
      avatar: '123',
      nickname: '啊叼吖'
    })
  }
  
  function toLogin() {
    console.log('首页ing');
  }
  
  const shortcuts = [
    {
      text: 'Today',
      value: new Date(),
    },
    {
      text: 'Yesterday',
      value: () => {
        const date = new Date()
        date.setTime(date.getTime() - 3600 * 1000 * 24)
        return date
      },
    },
    {
      text: 'A week ago',
      value: () => {
        const date = new Date()
        date.setTime(date.getTime() - 3600 * 1000 * 24 * 7)
        return date
      },
    },
  ]
  
  const disabledDate = (time: Date) => {
    return time.getTime() > Date.now()
  }
  
  </script>
  
  <style scoped>
  .demo-date-picker {
    display: flex;
    width: 100%;
    padding: 0;
    flex-wrap: wrap;
  }
  
  .demo-date-picker .block {
    padding: 30px 0;
    text-align: center;
    border-right: solid 1px var(--el-border-color);
    flex: 1;
  }
  
  .demo-date-picker .block:last-child {
    border-right: none;
  }
  
  .demo-date-picker .demonstration {
    display: block;
    color: var(--el-text-color-secondary);
    font-size: 14px;
    margin-bottom: 20px;
  }
  </style>
  