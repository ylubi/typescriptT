<script setup lang="ts">
import { ref } from 'vue'

// 接口定义对象的形状
interface User {
  id: number;
  name: string;
  email?: string; // 可选属性
}

// 使用接口为响应式对象添加强类型
const user: User = ({
  id: 1,
  name: '王二'
})

const user1 = ref<User>({
  id: 2,
  name: '张三'
})

// 更新用户信息（类型自动检查）
const updateUser = () => {
  user1.value = {
    id: 2,
    name: '李四',
    email: '李四@example.com'
  }
}
</script>

<template>
  <div class="container">
    <div class="section-container">
      <h2>TS 接口与对象</h2>
      <div class="section-item">
        <span class="remark">定义接口 User 变量 user</span>
        <span class="code">const user: User = ({ id: {{ user.id }}, name: '{{ user.name }}' })</span>
      </div>
      <div class="section-item">
        <span class="remark">vue 响应式变量 user1</span>
        <span class="code">const user1 = ref&lt;User&gt;({ id: {{ user1.id }}, name: '{{ user1.name }}' })</span>
        <button @click="updateUser">更新信息</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.container { display: grid; gap: 10px; padding: 12px; border: 1px solid #e5e7eb; border-radius: 8px; background: #f9fafb; }
.section-container { display: grid; gap: 8px; padding: 12px; border: 1px solid #2ba46d; border-radius: 8px; background: #ffffff; }
.section-container h2 { font-size: 16px; font-weight: 600; color: #1f2937; }
.section-item { display: flex; align-items: center; gap: 8px; }
.section-item .remark { font-size: 14px; font-weight: 500; color: #4b5563; }
.section-item .code { 
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
  font-size: 13px;
  color: #111827;
  background: #f3f4f6;
  border: 1px solid #e5e7eb;
  border-radius: 6px;
  padding: 6px 8px;
  line-height: 1.6;
  white-space: pre-wrap;
}
button {
  font-size: 14px;
  font-weight: 500;
  color: #ffffff;
  background: #2ba46d;
  border: 1px solid #2ba46d;
  border-radius: 6px;
  padding: 6px 12px;
  line-height: 1.6;
} 
</style>
