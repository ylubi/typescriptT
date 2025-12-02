<script setup lang="ts">
import { ref } from 'vue'

const message = ref<string>('你好，TypeScript')
const count = ref<number>(0)
const isDone = ref<boolean>(false)

const increment = () => {
  count.value++
}
</script>

<template>
  <div class="container">
    <div class="section-container">
      <h1>{{ message }}</h1>
      <span class="desc">TypeScript 类型示例</span>
      <div class="section-item">
        <span class="remark">计数</span>
        <span class="code">{{ count }}</span>
      </div>
      <div class="section-item">
        <span class="remark">状态</span>
        <span class="code">{{ isDone ? '已完成' : '未完成' }}</span>
      </div>
      <div class="section-item">
        <button @click="increment">递增</button>
        <button @click="isDone = !isDone">切换状态</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.container { display: grid; gap: 10px; padding: 12px; border: 1px solid #e5e7eb; border-radius: 8px; background: #f9fafb; }
.section-container { display: grid; gap: 8px; padding: 12px; border: 1px solid #d1d5db; border-radius: 8px; background: #ffffff; }
.section-container h1 { font-size: 18px; font-weight: 600; color: #1f2937; }
.section-container .desc { font-size: 14px; font-weight: 500; color: #4b5563; }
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
</style>
