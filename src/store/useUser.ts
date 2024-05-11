import { defineStore, acceptHMRUpdate } from 'pinia'
import type { IUserInfo } from '../types/user'
import { ref } from 'vue'
export const useUserStore = defineStore(
  'user',
  () => {
    // 用户信息
    const user = ref<IUserInfo>()
    // 设置用户，登录后使用
    const setUser = (u: IUserInfo) => {
      user.value = u
    }
    // 清空用户，退出后使用
    const delUser = () => {
      user.value = undefined
    }
    return { user, setUser, delUser }
  },
  {
    persist: true // 开启持久化
  }
)
if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useUserStore, import.meta.hot))
}
