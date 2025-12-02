<script setup lang="ts">
import { ref } from 'vue'

interface SimpleData { a: number; b?: string }
const data = ref<SimpleData>({ a: 1 })
const update = () => { data.value = { a: data.value.a + 1, b: 'ok' } }
</script>

<template>
  <div class="container">
    <div class="section-container">
      <h2>性能优化</h2>
      <div class="section-item">
        <span class="description">简化类型结构，避免过度复杂的条件/映射类型</span>
        <div class="row">
          <span class="remark">数据</span>
          <span class="code">{{ data }}</span>
        </div>
        <button @click="update">更新</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.container { display: grid; gap: 10px; padding: 12px; border: 1px solid #e5e7eb; border-radius: 8px; background: #f9fafb; }
.section-container { display: grid; gap: 8px; padding: 12px; border: 1px solid #2ba46d; border-radius: 8px; background: #ffffff; }
.section-container h2 { font-size: 16px; font-weight: 600; color: #1f2937; }
.section-item { display: flex; flex-direction: column; align-items: flex-start; gap: 8px; }
.row { display: flex; align-items: center; gap: 8px; }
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
button { font-size: 14px; font-weight: 500; color: #ffffff; background: #2ba46d; border: 1px solid #2ba46d; border-radius: 6px; padding: 6px 12px; }
</style>
