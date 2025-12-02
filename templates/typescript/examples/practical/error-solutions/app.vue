<script setup lang="ts">
import { ref } from 'vue'

// 隐式 any 错误示例与修复
function sum(a: number, b: number){ return a + b }

// 联合类型分支细化
function format(x: string | number){
  return typeof x === 'string' ? x.toUpperCase() : x.toFixed(2)
}

const r1 = ref(sum(1, 2))
const r2 = ref(format(3.1415))
</script>

<template>
  <div class="container">
    <div class="section-container">
      <h2>常见错误解决方案</h2>
      <div class="section-item">
        <span class="remark">求和结果</span>
        <span class="code">{{ r1 }}</span>
      </div>
      <div class="section-item">
        <span class="remark">格式化结果</span>
        <span class="code">{{ r2 }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.container { display: grid; gap: 10px; padding: 12px; border: 1px solid #e5e7eb; border-radius: 8px; background: #f9fafb; }
.section-container { display: grid; gap: 8px; padding: 12px; border: 1px solid #d1d5db; border-radius: 8px; background: #ffffff; }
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
</style>
